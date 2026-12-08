import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";

// Contact form submissions are stored in Firestore:
// Firebase Console > Firestore Database > Data > contactMessages
export async function saveContactMessage({ name, email, message }) {
  return addDoc(collection(db, "contactMessages"), {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
    createdAt: serverTimestamp(),
  });
}

export function getContactErrorMessage(error) {
  switch (error?.code) {
    case "permission-denied":
      return "Firebase rules نے write اجازت نہیں دی۔ firestore.rules کو Publish کریں۔";
    case "failed-precondition":
      return "Firestore Database ابھی create نہیں ہوا۔ Firebase Console میں database create کریں۔";
    case "unavailable":
      return "Internet connection check کریں اور دوبارہ کوشش کریں۔";
    default:
      return "Message send نہیں ہوا۔ Firebase setup check کریں۔";
  }
}
