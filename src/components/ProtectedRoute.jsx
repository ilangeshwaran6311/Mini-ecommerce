// ProtectedRoute Component
// Ensures only logged-in users can access protected pages
// If user not logged in, redirects to login page

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
    // Get auth state
    const { user, loading, isLoggedIn } = useAuth();

    // While checking auth status, show loading spinner
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block">
                        {/* Simple loading spinner */}
                        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    </div>
                    <p className="text-gray-600 mt-4">Loading...</p>
                </div>
            </div>
        );
    }

    // If user is logged in, show the protected component
    if (isLoggedIn && user) {
        return children;
    }

    // If user is NOT logged in, redirect to login page
    // The <Navigate> component redirects to the login page
    return <Navigate to="/login" replace />;
};

export default ProtectedRoute;
