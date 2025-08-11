
import { initializeApp, getApps, getApp, FirebaseOptions } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig: FirebaseOptions = {
  projectId: "ai-chatbuilder-dev",
  appId: "1:927668963144:web:af2d6a752c48af777f157d",
  storageBucket: "ai-chatbuilder-dev.appspot.com",
  apiKey: "AIzaSyBvysMMbUpnOtYAdRTfWaOeyuKRvJqs4-4",
  messagingSenderId: "927668963144",
  authDomain: "ai-chatbuilder-dev.firebaseapp.com",
};

// Dynamically set authDomain based on the current host, only on the client side.
if (typeof window !== 'undefined') {
  firebaseConfig.authDomain = window.location.hostname;
}

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
