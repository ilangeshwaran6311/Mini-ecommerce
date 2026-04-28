// This file initializes Firebase for our e-commerce app
// All Firebase services (Authentication, Firestore, Storage) are configured here

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// ==========================================
// STEP 1: Firebase credentials from .env.local
// ==========================================
// These values are loaded from .env.local (prefixed with VITE_)
// Vite automatically exposes them via import.meta.env

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
// This creates a Firebase instance that we can use throughout the app
const app = initializeApp(firebaseConfig);

// Export Firebase services that we'll use in other files:
// - Authentication (for Google login)
// - Firestore (for database)
// - Storage (for product images)

export const auth = getAuth(app);           // For user authentication
export const db = getFirestore(app);        // For database (Firestore)
export const storage = getStorage(app);     // For image storage

export default app;
