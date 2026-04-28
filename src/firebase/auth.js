// This file contains all authentication functions
// It handles Google Sign-In, Sign-Out, and user session management

import {
    signInWithPopup,
    signOut,
    GoogleAuthProvider,
    onAuthStateChanged,
} from 'firebase/auth';
import { auth } from './config';

// Create a Google provider instance
// This tells Firebase we want to use Google as the authentication provider
const googleProvider = new GoogleAuthProvider();

// ==========================================
// GOOGLE LOGIN FUNCTION
// ==========================================
// When user clicks "Login with Google", this function is called
// It opens a popup where user enters their Google credentials
// Returns: Promise with user data if successful

export const loginWithGoogle = async () => {
    try {
        // signInWithPopup opens a popup window for Google login
        // auth = Firebase auth instance
        // googleProvider = Google as the auth provider
        const result = await signInWithPopup(auth, googleProvider);

        // If login is successful, return the user object
        // User object contains: uid, email, displayName, photoURL
        return result.user;
    } catch (error) {
        // If something goes wrong, catch the error and throw it
        // so the component that called this can handle it
        console.error('Login error:', error);
        throw error;
    }
};

// ==========================================
// GOOGLE LOGOUT FUNCTION
// ==========================================
// When user clicks logout, this function clears their session

export const logout = async () => {
    try {
        // signOut clears the user session from Firebase
        await signOut(auth);
        console.log('User logged out successfully');
    } catch (error) {
        console.error('Logout error:', error);
        throw error;
    }
};

// ==========================================
// MONITOR AUTH STATE
// ==========================================
// This is a listener that runs whenever user login state changes
// It's used in AuthContext to update global login state

export const onAuthStateChange = (callback) => {
    // onAuthStateChanged returns an unsubscribe function
    // Call it when component unmounts to stop listening
    return onAuthStateChanged(auth, callback);
};

// ==========================================
// GET CURRENT USER
// ==========================================
// Returns the currently logged-in user or null

export const getCurrentUser = () => {
    return auth.currentUser;
};
