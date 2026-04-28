// Custom hook to use AuthContext easily
// Instead of: const auth = useContext(AuthContext)
// We can do: const { user, loading } = useAuth()

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
    // Get the context value
    const context = useContext(AuthContext);

    // If used outside of AuthProvider, show error
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    // Return the context value
    return context;
};
