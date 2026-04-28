// Navigation Bar Component
// Fixed: FaSignOutAlt corrected (was using FaSignOut), FaBars/FaTimes verified (was FaMenu/FaX), Admin email now uses VITE_ADMIN_EMAIL
// Displays navigation links, shopping cart badge, and user menu
// Changes based on login state

// Fixed imports: FaSignOutAlt corrected, FaBars and FaTimes verified
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    FaShoppingCart,
    FaUser,
    FaSignOutAlt,
    FaBars,
    FaTimes,
    FaHome,
    FaBox,
    FaHeart,
} from 'react-icons/fa';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../firebase/auth';
import { toast } from 'react-toastify';

const Navbar = () => {
    // Get cart items count
    const { getTotalItems } = useCart();

    // Get user and auth state
    const { user, isLoggedIn } = useAuth();

    // Navigation
    const navigate = useNavigate();
    const location = useLocation();

    // Mobile menu state
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // User menu state
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    // ==========================================
    // HANDLE LOGOUT
    // ==========================================
    const handleLogout = async () => {
        try {
            await logout();
            toast.success('Logged out successfully');
            navigate('/login');
            setUserMenuOpen(false);
        } catch (error) {
            console.error('Logout error:', error);
            toast.error('Logout failed');
        }
    };

    // Check if link is active
    const isActive = (path) => {
        return location.pathname === path ? 'text-indigo-600 font-bold' : 'text-gray-700';
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                {/* ==========================================
            LOGO
            ========================================== */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="text-3xl">🛍️</div>
                    <span className="text-2xl font-bold text-indigo-600 hidden sm:inline">
                        ShopHub
                    </span>
                </Link>

                {/* ==========================================
            DESKTOP NAVIGATION MENU
            ========================================== */}
                <div className="hidden md:flex items-center gap-8">
                    {/* Home link */}
                    <Link
                        to="/"
                        className={`flex items-center gap-1 hover:text-indigo-600 transition-colors ${isActive(
                            '/'
                        )}`}
                    >
                        <FaHome /> Home
                    </Link>

                    {/* Products link */}
                    <Link
                        to="/products"
                        className={`flex items-center gap-1 hover:text-indigo-600 transition-colors ${isActive(
                            '/products'
                        )}`}
                    >
                        <FaBox /> Products
                    </Link>

                    {/* Wishlist link (only for logged in users) */}
                    {isLoggedIn && (
                        <Link
                            to="/wishlist"
                            className={`flex items-center gap-1 hover:text-indigo-600 transition-colors ${isActive(
                                '/wishlist'
                            )}`}
                        >
                            <FaHeart /> Wishlist
                        </Link>
                    )}

                    {/* Admin link (only for admin users) */}
                    {isLoggedIn && user?.email === import.meta.env.VITE_ADMIN_EMAIL && (
                        <Link
                            to="/admin"
                            className={`flex items-center gap-1 hover:text-indigo-600 transition-colors ${isActive(
                                '/admin'
                            )}`}
                        >
                            ⚙️ Admin
                        </Link>
                    )}
                </div>

                {/* ==========================================
            RIGHT SIDE - CART & USER MENU
            ========================================== */}
                <div className="flex items-center gap-4">
                    {/* Shopping Cart Icon */}
                    <Link to="/cart" className="relative hover:text-indigo-600 transition-colors">
                        <FaShoppingCart size={24} />
                        {/* Cart items count badge */}
                        {getTotalItems() > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                {getTotalItems()}
                            </span>
                        )}
                    </Link>

                    {/* User Menu - Only show if logged in */}
                    {isLoggedIn && user ? (
                        <div className="relative">
                            {/* User avatar button */}
                            <button
                                onClick={() => setUserMenuOpen(!userMenuOpen)}
                                className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg transition-colors"
                            >
                                {/* User profile picture or default avatar */}
                                {user.photoURL ? (
                                    <img
                                        src={user.photoURL}
                                        alt={user.displayName}
                                        className="w-8 h-8 rounded-full"
                                    />
                                ) : (
                                    <FaUser size={20} />
                                )}
                                <span className="hidden sm:inline text-gray-800 font-semibold">
                                    {user.displayName?.split(' ')[0]}
                                </span>
                            </button>

                            {/* User dropdown menu */}
                            {userMenuOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-50">
                                    {/* User email */}
                                    <div className="px-4 py-3 border-b border-gray-200">
                                        <p className="text-sm text-gray-600">Signed in as</p>
                                        <p className="font-semibold text-gray-800 truncate">
                                            {user.email}
                                        </p>
                                    </div>

                                    {/* Menu items */}
                                    <Link
                                        to="/orders"
                                        className="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                                        onClick={() => setUserMenuOpen(false)}
                                    >
                                        📦 My Orders
                                    </Link>

                                    <Link
                                        to="/wishlist"
                                        className="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors md:hidden"
                                        onClick={() => setUserMenuOpen(false)}
                                    >
                                        ❤️ Wishlist
                                    </Link>

                                    {/* Logout button */}
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                                    >
                                        <FaSignOutAlt /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        // Login button - show when not logged in
                        <Link
                            to="/login"
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
                        >
                            <FaUser /> Login
                        </Link>
                    )}

                    {/* Mobile menu toggle button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-gray-800"
                    >
                        {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>
                </div>
            </div>

            {/* ==========================================
          MOBILE NAVIGATION MENU
          ========================================== */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-gray-50 border-t border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
                        {/* Home link */}
                        <Link
                            to="/"
                            className="block px-4 py-2 text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            🏠 Home
                        </Link>

                        {/* Products link */}
                        <Link
                            to="/products"
                            className="block px-4 py-2 text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            📦 Products
                        </Link>

                        {/* Wishlist link */}
                        {isLoggedIn && (
                            <Link
                                to="/wishlist"
                                className="block px-4 py-2 text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                ❤️ Wishlist
                            </Link>
                        )}

                        {/* Admin link */}
                        {isLoggedIn && user?.email === import.meta.env.VITE_ADMIN_EMAIL && (
                            <Link
                                to="/admin"
                                className="block px-4 py-2 text-gray-800 hover:bg-gray-200 rounded-lg transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                ⚙️ Admin Dashboard
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
