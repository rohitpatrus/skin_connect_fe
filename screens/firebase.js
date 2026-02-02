import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAKTxXH5X6G4e-zwWMvGE_LyDMlXiVOy5E",
  authDomain: "skin-5f0fa.firebaseapp.com",
  projectId: "skin-5f0fa",
  storageBucket: "skin-5f0fa.firebasestorage.app",
  messagingSenderId: "632917854896",
  appId: "1:632917854896:web:f91ce20c19632d75254975",
};

const app = initializeApp(firebaseConfig);

// 🔐 Auth
export const auth = getAuth(app);

// 🗄️ Firestore (THIS WAS MISSING ❗)
export const db = getFirestore(app);

export default app;
