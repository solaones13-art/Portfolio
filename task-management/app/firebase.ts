import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Use your provided config (corrected storageBucket value)
const firebaseConfig = {
  apiKey: "AIzaSyAZ1klYfX8LLAOIshyIhjYAOVuXDp23uno",
  authDomain: "task-management-75939.firebaseapp.com",
  projectId: "task-management-75939",
  storageBucket: "task-management-75939.appspot.com",
  messagingSenderId: "259258548829",
  appId: "1:259258548829:web:3b0ac0234ecfcf9d78c3b4",
  databaseURL: "https://task-management-75939-default-rtdb.firebaseio.com"
};

console.log("FIREBASE CONFIG:", firebaseConfig);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const realtimeDB = getDatabase(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { db, realtimeDB, auth, googleProvider };