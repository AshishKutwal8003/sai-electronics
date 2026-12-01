import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Set these VITE_FIREBASE_* variables in .env.local or in the Vercel project
// settings. Firebase's web config identifies the project; secure access with
// Firebase Authentication and Firestore rules rather than treating it as a secret.
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDe3ZaSc2pRH2qXLcumJWYnW5bXD01HnoY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'shree-sai-electronics.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'shree-sai-electronics',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'shree-sai-electronics.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '711715179574',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:711715179574:web:3aabf0b9365ff41a151c97',
};

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
