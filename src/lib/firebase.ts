import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const baseConfig = {
  "projectId": "ai-chatbuilder-dev",
  "appId": "1:927668963144:web:af2d6a752c48af777f157d",
  "storageBucket": "ai-chatbuilder-dev.firebasestorage.app",
  "apiKey": "AIzaSyBvysMMbUpnOtYAdRTfWaOeyuKRvJqs4-4",
  "messagingSenderId": "927668963144"
};

let firebaseConfig = { ...baseConfig, authDomain: `${baseConfig.projectId}.firebaseapp.com`};

if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname.includes('cloudworkstations.dev') || hostname.includes('localhost')) {
         firebaseConfig = {
            ...baseConfig,
            authDomain: `${baseConfig.projectId}.firebaseapp.com`
         }
    }
}


// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
