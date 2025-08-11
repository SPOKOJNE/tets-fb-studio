
import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Base Firebase configuration from your project settings
const firebaseConfig: FirebaseOptions = {
    "apiKey": "AIzaSyBvysMMbUpnOtYAdRTfWaOeyuKRvJqs4-4",
    // authDomain will be overridden by the environment variable
    "authDomain": "ai-chatbuilder-dev.firebaseapp.com",
    "projectId": "ai-chatbuilder-dev",
    "storageBucket": "ai-chatbuilder-dev.appspot.com",
    "messagingSenderId": "927668963144",
    "appId": "1:927668963144:web:af2d6a752c48af777f157d"
};

// Override authDomain with environment variable if available
if (process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN) {
  firebaseConfig.authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
}

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
