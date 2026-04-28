// Main App Component
// Sets up all routes, providers, and main layout structure
// Routes include: Home, Products, Cart, Checkout, Orders, Wishlist, Admin, Login

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import Admin from './pages/Admin';

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {
    return (
        <Router>
            {/* AuthProvider wraps everything so we have access to auth state globally */}
            <AuthProvider>
                {/* CartProvider wraps everything so we have access to cart state globally */}
                <CartProvider>
                    {/* Main app layout */}
                    <div className="min-h-screen bg-gray-50 flex flex-col">
                        {/* Navigation bar - shown on all pages */}
                        <Navbar />

                        {/* Main content area - routes go here */}
                        <main className="flex-grow">
                            <Routes>
                                {/* ==========================================
                    PUBLIC ROUTES (everyone can access)
                    ========================================== */}

                                {/* Home page - landing page with featured products */}
                                <Route path="/" element={<Home />} />

                                {/* Products page - browse all products with filters */}
                                <Route path="/products" element={<Products />} />

                                {/* Product detail page - detailed view of a single product */}
                                <Route path="/product/:productId" element={<ProductDetail />} />

                                {/* Login page - Google OAuth login */}
                                <Route path="/login" element={<Login />} />

                                {/* Cart page - view and manage shopping cart */}
                                <Route path="/cart" element={<Cart />} />

                                {/* ==========================================
                    PROTECTED ROUTES (only logged-in users)
                    ========================================== */}

                                {/* Checkout page - payment processing */}
                                <Route
                                    path="/checkout"
                                    element={
                                        <ProtectedRoute>
                                            <Checkout />
                                        </ProtectedRoute>
                                    }
                                />

                                {/* Order success page - shown after successful payment */}
                                <Route
                                    path="/order-success"
                                    element={
                                        <ProtectedRoute>
                                            <OrderSuccess />
                                        </ProtectedRoute>
                                    }
                                />

                                {/* Orders page - view order history */}
                                <Route
                                    path="/orders"
                                    element={
                                        <ProtectedRoute>
                                            <Orders />
                                        </ProtectedRoute>
                                    }
                                />

                                {/* Wishlist page - view saved products */}
                                <Route
                                    path="/wishlist"
                                    element={
                                        <ProtectedRoute>
                                            <Wishlist />
                                        </ProtectedRoute>
                                    }
                                />

                                {/* Admin dashboard - manage products */}
                                <Route
                                    path="/admin"
                                    element={
                                        <ProtectedRoute>
                                            <Admin />
                                        </ProtectedRoute>
                                    }
                                />

                                {/* ==========================================
                    CATCH-ALL ROUTE
                    ========================================== */}
                                {/* If no route matches, redirect to home page */}
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                        </main>

                        {/* ==========================================
                TOAST NOTIFICATIONS
                ========================================== */}
                        {/* Shows success/error messages */}
                        <ToastContainer
                            position="bottom-right"
                            autoClose={3000}
                            hideProgressBar={false}
                            newestOnTop={false}
                            closeOnClick
                            rtl={false}
                            pauseOnFocusLoss
                            draggable
                            pauseOnHover
                        />
                    </div>
                </CartProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
