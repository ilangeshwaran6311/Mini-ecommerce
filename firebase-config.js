// This file initializes Firebase for our e-commerce app
// All Firebase services (Authentication, Firestore, Storage) are configured here

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// ==========================================
// STEP 1: Add your Firebase credentials here
// ==========================================
// Go to Firebase Console -> Your Project -> Settings -> Web App
// Copy all values from the Firebase SDK snippet below:

const firebaseConfig = {
    // Example values - REPLACE WITH YOUR OWN
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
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
