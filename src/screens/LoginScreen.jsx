import { useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, ActivityIndicator, View, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { colors } from "../theme";

const ERRORS = {
  "auth/wrong-password": "Wrong password for this email.",
  "auth/invalid-credential": "Wrong email or password.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/operation-not-allowed": "Email/Password sign-in is not enabled in Firebase Authentication.",
};

export default function LoginScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const submit = async () => {
    if (!name.trim() || !email.trim() || password.length < 6) {
      setStatus({ ok: false, text: "Enter name, email and a password of at least 6 characters." });
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: name.trim() });
        await setDoc(doc(db, "users", cred.user.uid), {
          name: name.trim(),
          email: email.trim(),
          createdAt: serverTimestamp(),
        });
        setStatus({ ok: true, text: "Account created successfully!" });
      } catch (e) {
        if (e.code !== "auth/email-already-in-use") throw e;
        await signInWithEmailAndPassword(auth, email.trim(), password);
        setStatus({ ok: true, text: "Welcome back! You are logged in." });
      }
      setName(""); setEmail(""); setPassword("");
      setTimeout(() => navigation.navigate("Products"), 1000);
    } catch (e) {
      console.error(e);
      setStatus({ ok: false, text: ERRORS[e.code] || "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView style={{ backgroundColor: "#fff" }} contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>WELCOME BACK</Text>
        <Text style={styles.h1}>Login / Sign Up</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Enter your name" />
        <Text style={styles.label}>Email Address</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="name@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Text style={styles.label}>Password</Text>
        <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="At least 6 characters" secureTextEntry autoCapitalize="none" />

        <TouchableOpacity style={styles.btn} onPress={submit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Continue</Text>}
        </TouchableOpacity>

        <Text style={styles.note}>New email: an account is created. Existing email: you are logged in.</Text>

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
  note: { color: colors.muted, fontSize: 13, marginTop: 12 },
  alert: { padding: 12, borderRadius: 8, marginTop: 16 },
});
