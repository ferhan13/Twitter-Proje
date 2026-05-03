// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";





// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCDvAu940OkW1t7fZ8Ed4R16eiTBudgsTQ",
  authDomain: "hs-twitter-5e18e.firebaseapp.com",
  projectId: "hs-twitter-5e18e",
  storageBucket: "hs-twitter-5e18e.firebasestorage.app",
  messagingSenderId: "26669385368",
  appId: "1:26669385368:web:80dec308ea48f47448b2ed"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();

export const db = getFirestore(app);

export const storage = getStorage(app);