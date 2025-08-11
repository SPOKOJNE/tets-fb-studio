
import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig: FirebaseOptions = {
    "projectId": "ai-chatbuilder-dev",
    "appId": "1:927668963144:web:af2d6a752c48af777f157d",
    "storageBucket": "ai-chatbuilder-dev.appspot.com",
    "apiKey": "AIzaSyBvysMMbUpnOtYAdRTfWaOeyuKRvJqs4-4",
    "authDomain": "ai-chatbuilder-dev.firebaseapp.com",
    "messagingSenderId": "927668963144"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
