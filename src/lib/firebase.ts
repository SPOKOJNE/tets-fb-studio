
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "ai-chatbuilder-dev",
  "appId": "1:927668963144:web:af2d6a752c48af777f157d",
  "storageBucket": "ai-chatbuilder-dev.firebasestorage.app",
  "apiKey": process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  "authDomain": "ai-chatbuilder-dev.firebaseapp.com",
  "messagingSenderId": "927668963144"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
