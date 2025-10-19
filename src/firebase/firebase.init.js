// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCNJ3uKabkDf1VYtQTCsR_DJ2T5SH_m7CY",
  authDomain: "carrear-bcd08.firebaseapp.com",
  projectId: "carrear-bcd08",
  storageBucket: "carrear-bcd08.firebasestorage.app",
  messagingSenderId: "623014399499",
  appId: "1:623014399499:web:dcf076289d65d186e7c10e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);