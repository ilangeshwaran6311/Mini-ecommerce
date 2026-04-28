// This file creates a global context for authentication state
// Context is like a store that holds login information accessible from any component
// Without Context, we'd have to pass props down through many levels

import React, { createContext, useEffect, useState } from 'react';
import { onAuthStateChange } from '../firebase/auth';

// Step 1: Create the context object
// This will hold all auth-related data
export const AuthContext = createContext();

// Step 2: Create the provider component
// This wraps our entire app and provides auth data to all child components
export const AuthProvider = ({ children }) => {
    // State to store current user (null if not logged in)
    const [user, setUser] = useState(null);

    // State to track if we're still loading auth data
    // Useful to show loading spinner while checking if user is logged in
    const [loading, setLoading] = useState(true);

    // useEffect runs once when component mounts
    // It sets up a listener for auth state changes
    useEffect(() => {
        // onAuthStateChange is our listener from auth.js
        // It runs whenever user logs in or out
        // Returns an unsubscribe function
        const unsubscribe = onAuthStateChange((currentUser) => {
            // If user is logged in, currentUser will have their data
            // If user is logged out, currentUser will be null
            if (currentUser) {
                // User is logged in - save their info to state
                setUser({
                    uid: currentUser.uid,
                    email: currentUser.email,
                    displayName: currentUser.displayName,
                    photoURL: currentUser.photoURL,
                    // We'll check if they're admin by querying Firestore later
                });
            } else {
                // User is not logged in
                setUser(null);
            }
            // Stop showing loading spinner
            setLoading(false);
        });

        // Cleanup function - runs when component unmounts
        // Unsubscribe from the listener to avoid memory leaks
        return () => unsubscribe();
    }, []); // Empty dependency array means this runs only once on mount

    // The value prop contains all data we want to share with child components
    const value = {
        user,        // Current user object or null
        loading,     // Whether we're still checking auth state
        isLoggedIn: !!user, // Boolean: true if user exists
    };

    return (
        // Wrap children with AuthContext.Provider
        // Any component can now access user, loading, isLoggedIn via useContext(AuthContext)
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
