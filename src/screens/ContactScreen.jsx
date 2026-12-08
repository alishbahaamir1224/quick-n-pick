import { useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { getContactErrorMessage, saveContactMessage } from "../services/contactService";
import { colors } from "../theme";

export default function ContactScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const submit = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ ok: false, text: "Please fill in all fields." });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      await saveContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setName(""); setEmail(""); setMessage("");
      setStatus({ ok: true, text: "Thank you! Your message has been sent." });
    } catch (e) {
      console.error(e);
      setStatus({ ok: false, text: getContactErrorMessage(e) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView style={{ backgroundColor: "#fff" }} contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>WE'RE HERE TO HELP</Text>
        <Text style={styles.h1}>Contact Us</Text>

        <Text style={styles.label}>Your Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Enter your name" />
        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Enter your email" keyboardType="email-address" autoCapitalize="none" />
        <Text style={styles.label}>Message</Text>
        <TextInput style={[styles.input, { height: 120, textAlignVertical: "top" }]} value={message} onChangeText={setMessage} placeholder="Write your message" multiline />

        <TouchableOpacity style={styles.btn} onPress={submit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Send Message</Text>}
        </TouchableOpacity>

        {status && (
          <View style={[styles.alert, { backgroundColor: status.ok ? "#dcfce7" : "#fee2e2" }]}>
            <Text style={{ color: status.ok ? colors.success : colors.danger }}>{status.text}</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.purple, fontWeight: "700", letterSpacing: 2, fontSize: 12 },
  h1: { fontSize: 28, fontWeight: "800", color: colors.ink, marginBottom: 8 },
  label: { marginTop: 14, marginBottom: 6, fontWeight: "600", color: colors.ink },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 9, padding: 12, fontSize: 16 },
  btn: { backgroundColor: colors.purple, borderRadius: 9, paddingVertical: 14, alignItems: "center", marginTop: 22 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  alert: { padding: 12, borderRadius: 8, marginTop: 16 },
});
