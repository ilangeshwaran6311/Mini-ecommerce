// Login page with Google OAuth button
// This page is shown when user is not logged in

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGoogle, FaShoppingCart } from 'react-icons/fa';
import { loginWithGoogle } from '../firebase/auth';
import { toast } from 'react-toastify';

const Login = () => {
    // useNavigate hook lets us redirect to other pages
    const navigate = useNavigate();

    // State to show/hide loading spinner during login
    const [loading, setLoading] = useState(false);

    // Handle Google login button click
    const handleGoogleLogin = async () => {
        try {
            setLoading(true);
            // Call the loginWithGoogle function from firebase/auth.js
            const user = await loginWithGoogle();

            // If login successful, show success message
            toast.success(`Welcome, ${user.displayName}!`);

            // Redirect to home page
            // The app will automatically show home page since user is now logged in
            navigate('/');
        } catch (error) {
            // Handle different error types
            if (error.code === 'auth/popup-closed-by-user') {
                toast.error('Login cancelled');
            } else if (error.code === 'auth/network-request-failed') {
                toast.error('Network error. Check your internet connection');
            } else {
                toast.error('Login failed. Please try again.');
            }
            console.error('Login error:', error);
        } finally {
            // Stop loading spinner regardless of success or failure
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                {/* Logo and title */}
                <div className="text-center mb-8">
                    {/* Shopping cart icon */}
                    <div className="flex justify-center mb-4">
                        <div className="bg-indigo-600 text-white p-4 rounded-full">
                            <FaShoppingCart size={32} />
                        </div>
                    </div>

                    {/* App title */}
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        ShopHub
                    </h1>

                    {/* Subtitle */}
                    <p className="text-gray-600 text-sm">
                        Your favorite online shopping destination
                    </p>
                </div>

                {/* Login description */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        Welcome Back!
                    </h2>
                    <p className="text-gray-600">
                        Sign in to your account to continue shopping
                    </p>
                </div>

                {/* Google login button */}
                <button
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className={`
            w-full flex items-center justify-center gap-3
            bg-white border-2 border-gray-300 hover:border-indigo-600
            hover:bg-indigo-50 text-gray-800 font-semibold
            py-3 px-4 rounded-lg transition-all duration-300
            ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
                >
                    {/* Google icon */}
                    <FaGoogle size={20} className="text-red-500" />

                    {/* Button text - changes during loading */}
                    <span>
                        {loading ? 'Signing in...' : 'Sign in with Google'}
                    </span>
                </button>

                {/* Benefits list */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                    <p className="text-gray-600 text-sm font-semibold mb-4">
                        Why sign in?
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            Track your orders
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            Save your favorite items
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            Fast checkout experience
                        </li>
                    </ul>
                </div>

                {/* Privacy notice */}
                <p className="text-xs text-gray-500 text-center mt-8">
                    By signing in, you agree to our Terms of Service and Privacy Policy
                </p>
            </div>
        </div>
    );
};

export default Login;
