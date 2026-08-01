import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCB89LVGs8KPXNEtjzvWn918WwmEoc4BM0",
  authDomain: "jurnal-trading-ict-a9eb0.firebaseapp.com",
  projectId: "jurnal-trading-ict-a9eb0",
  storageBucket: "jurnal-trading-ict-a9eb0.firebasestorage.app",
  messagingSenderId: "292113581926",
  appId: "1:292113581926:web:973346b24ab4825e6e2aa7",
  measurementId: "G-CF255J5MRE"
};
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };