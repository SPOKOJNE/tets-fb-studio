
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const baseConfig = {
  "projectId": "ai-chatbuilder-dev",
  "appId": "1:927668963144:web:af2d6a752c48af777f157d",
  "storageBucket": "ai-chatbuilder-dev.firebasestorage.app",
  "apiKey": process.env.FIREBASE_API_KEY,
  "messagingSenderId": "927668963144"
};

let firebaseConfig;

if (typeof window !== 'undefined') {
  const hostname = window.location.hostname;
  // For local development and cloud workstations, we need a dynamic authDomain
  // For production, it's derived from projectId.
  const authDomain = hostname.includes('cloudworkstations.dev') || hostname.includes('localhost')
    ? hostname 
    : `${baseConfig.projectId}.firebaseapp.com`;

  firebaseConfig = {
    ...baseConfig,
    authDomain: authDomain
  };
} else {
  // For server-side rendering, use the default production authDomain
  firebaseConfig = {
    ...baseConfig,
    authDomain: `${baseConfig.projectId}.firebaseapp.com`
  };
}


// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
