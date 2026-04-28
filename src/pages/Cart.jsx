// Cart Page - displays all items in cart with quantity controls
// Shows subtotal, GST calculation, and total price in Indian Rupees

import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../hooks/useCart';
import { formatPrice, calculateCartTotal } from '../utils/priceFormatter';

const Cart = () => {
    // Get cart functions and items
    const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

    // Calculate totals including GST
    const totals = calculateCartTotal(cartItems);

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* ==========================================
            PAGE TITLE
            ========================================== */}
                <h1 className="text-4xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

                {/* ==========================================
            EMPTY CART STATE
            ========================================== */}
                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <div className="text-6xl mb-4">🛒</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Your cart is empty
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Add some products to get started!
                        </p>
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700"
                        >
                            <FaArrowLeft />
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    // ==========================================
                    // FILLED CART STATE
                    // ==========================================
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left side - Cart items list */}
                        <div className="lg:col-span-2">
                            {/* Cart items table header (desktop only) */}
                            <div className="hidden md:grid grid-cols-5 gap-4 bg-gray-200 p-4 rounded-lg mb-4 font-semibold">
                                <div className="col-span-2">Product</div>
                                <div className="text-center">Quantity</div>
                                <div className="text-right">Price</div>
                                <div></div>
                            </div>

                            {/* Cart items list */}
                            <div className="space-y-4">
                                {cartItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-white rounded-lg shadow p-4 md:p-0"
                                    >
                                        <div className="md:grid md:grid-cols-5 md:gap-4 md:items-center">
                                            {/* Product image and name */}
                                            <div className="col-span-2 flex gap-4 mb-4 md:mb-0">
                                                <Link
                                                    to={`/product/${item.id}`}
                                                    className="flex-shrink-0"
                                                >
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-20 h-20 object-cover rounded-lg hover:opacity-75"
                                                    />
                                                </Link>
                                                <div className="flex-1">
                                                    <Link
                                                        to={`/product/${item.id}`}
                                                        className="font-semibold text-gray-800 hover:text-indigo-600 line-clamp-2"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                    <p className="text-gray-600 text-sm mt-1">
                                                        {formatPrice(item.price)}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Quantity controls */}
                                            <div className="text-center mb-4 md:mb-0">
                                                <div className="flex items-center justify-center border border-gray-300 rounded-lg inline-flex">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                Math.max(1, item.quantity - 1)
                                                            )
                                                        }
                                                        className="px-3 py-1 hover:bg-gray-100"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="px-4 py-1 border-l border-r border-gray-300">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.id, item.quantity + 1)
                                                        }
                                                        className="px-3 py-1 hover:bg-gray-100"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Item total price */}
                                            <div className="text-right font-semibold text-gray-800 mb-4 md:mb-0">
                                                {formatPrice(item.price * item.quantity)}
                                            </div>

                                            {/* Delete button */}
                                            <div className="flex justify-end">
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                                                >
                                                    <FaTrash size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Continue shopping button */}
                            <Link
                                to="/products"
                                className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold mt-6"
                            >
                                <FaArrowLeft />
                                Continue Shopping
                            </Link>
                        </div>

                        {/* Right side - Order summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow sticky top-4 p-6">
                                {/* Order summary title */}
                                <h2 className="text-xl font-bold text-gray-800 mb-6">
                                    Order Summary
                                </h2>

                                {/* Subtotal */}
                                <div className="flex justify-between mb-3 text-gray-600">
                                    <span>Subtotal ({cartItems.length} items)</span>
                                    <span>{formatPrice(totals.subtotal)}</span>
                                </div>

                                {/* Shipping (free) */}
                                <div className="flex justify-between mb-3 text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-semibold">FREE</span>
                                </div>

                                {/* GST 18% breakdown */}
                                <div className="bg-blue-50 p-3 rounded mb-4 text-sm">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-gray-700">GST (18%)</span>
                                        <span className="font-semibold">
                                            {formatPrice(totals.gst)}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 text-xs">
                                        Including applicable taxes
                                    </p>
                                </div>

                                {/* Total */}
                                <div className="border-t border-gray-200 pt-4 mb-6">
                                    <div className="flex justify-between mb-4">
                                        <span className="text-lg font-bold text-gray-800">
                                            Total
                                        </span>
                                        <span className="text-2xl font-bold text-indigo-600">
                                            {formatPrice(totals.total)}
                                        </span>
                                    </div>
                                </div>

                                {/* Checkout button */}
                                <Link
                                    to="/checkout"
                                    className="w-full block text-center bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors mb-3"
                                >
                                    Proceed to Checkout
                                </Link>

                                {/* Clear cart button */}
                                <button
                                    onClick={clearCart}
                                    className="w-full text-center bg-red-50 text-red-600 font-semibold py-2 rounded-lg hover:bg-red-100 transition-colors"
                                >
                                    Clear Cart
                                </button>

                                {/* Trust badges */}
                                <div className="mt-6 pt-6 border-t border-gray-200 space-y-2 text-sm text-gray-600">
                                    <p className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span> Secure Checkout
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span> 30-Day Returns
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span> Free Shipping Above ₹500
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
