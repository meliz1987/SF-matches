// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSAFcO-ZrvGwzt9u7UgQdKBCUCZQj25Mg",
  authDomain: "streetfighter-matches.firebaseapp.com",
  projectId: "streetfighter-matches",
  storageBucket: "streetfighter-matches.firebasestorage.app",
  messagingSenderId: "728638487859",
  appId: "1:728638487859:web:863b2e4b74987a65925246"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);