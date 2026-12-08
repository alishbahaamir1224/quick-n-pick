import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Paste the values from:
// Firebase Console > Project settings > Your apps > Web app > firebaseConfig
const firebaseConfig = {
  apiKey: "AIzaSyAFRZNEo0F9DB2J1siFNOWkPWAiSImM7bg",
  authDomain: "quickbite-c68ee.firebaseapp.com",
  projectId: "quickbite-c68ee",
  storageBucket: "quickbite-c68ee.firebasestorage.app",
  messagingSenderId: "945126541650",
  appId: "1:945126541650:web:e44cd761b39571a058528b",
  measurementId: "G-V6LLGSF596"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
