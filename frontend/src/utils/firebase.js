// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API,
  authDomain: "nexora-ai-b09ed.firebaseapp.com",
  projectId: "nexora-ai-b09ed",
  storageBucket: "nexora-ai-b09ed.firebasestorage.app",
  messagingSenderId: "75153563828",
  appId: "1:75153563828:web:70fec05553ac796772f7e1",
  measurementId: "G-S1QK050RLJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app) ; 
export const googleProvider = new GoogleAuthProvider() ;