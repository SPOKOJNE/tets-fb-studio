
import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

// Base Firebase configuration from your project settings
const firebaseConfig: FirebaseOptions = {
    "apiKey": "AIzaSyBvysMMbUpnOtYAdRTfWaOeyuKRvJqs4-4",
    "projectId": "ai-chatbuilder-dev",
    "appId": "1:927668963144:web:af2d6a752c48af777f157d",
    "storageBucket": "ai-chatbuilder-dev.appspot.com",
    "messagingSenderId": "927668963144"
};

// Dynamically set authDomain only on the client-side to ensure correct redirect URIs.
if (typeof window !== 'undefined') {
  firebaseConfig.authDomain = window.location.hostname;
}

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
