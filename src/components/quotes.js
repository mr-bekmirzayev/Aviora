import { initializeApp } from "firebase/app";
import { collection, getDocs, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDGsdvahjYJzRmFxY_7Qn_OpwF6R6HefZE",
  authDomain: "aviora-app-99e51.firebaseapp.com",
  projectId: "aviora-app-99e51",
  storageBucket: "aviora-app-99e51.firebasestorage.app",
  messagingSenderId: "446178656641",
  appId: "1:446178656641:web:c1b8a3ea772b57caa0a880",
  measurementId: "G-E0L2QFGT6S",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function fetchQuotes() {
  const snapshot = await getDocs(collection(db, "quotes"));
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data()
  }))
}
