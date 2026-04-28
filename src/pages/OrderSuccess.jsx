// Order Success Page
// Shown after successful payment with transaction ID and order details
// Allows user to track order or continue shopping

import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight, FaHome } from 'react-icons/fa';
import { formatPrice } from '../utils/priceFormatter';

const OrderSuccess = () => {
    // Get order details from navigation state
    const location = useLocation();
    const navigate = useNavigate();

    // Order details passed from Checkout page
    const orderDetails = location.state;

    // If no order details, redirect to home
    if (!orderDetails) {
        navigate('/');
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-12 px-4">
            <div className="max-w-2xl mx-auto">
                {/* ==========================================
            SUCCESS ICON AND MESSAGE
            ========================================== */}
                <div className="text-center mb-8">
                    {/* Large green check icon */}
                    <div className="inline-block">
                        <FaCheckCircle className="text-6xl text-green-500 mb-4" />
                    </div>

                    {/* Success title */}
                    <h1 className="text-4xl font-bold text-green-900 mb-2">
                        Order Confirmed!
                    </h1>

                    {/* Subtitle */}
                    <p className="text-lg text-green-700">
                        Thank you for your purchase. Your order has been placed successfully.
                    </p>
                </div>

                {/* ==========================================
            ORDER DETAILS CARD
            ========================================== */}
                <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                    {/* Order ID section */}
                    <div className="mb-8 pb-8 border-b border-gray-200">
                        <h2 className="text-sm font-semibold text-gray-600 mb-2">
                            Order ID
                        </h2>
                        <p className="text-2xl font-bold text-gray-800 font-mono break-all">
                            {orderDetails.orderId}
                        </p>
                    </div>

                    {/* Transaction details grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 pb-8 border-b border-gray-200">
                        {/* Transaction ID */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-600 mb-2">
                                Transaction ID
                            </h3>
                            <p className="text-lg font-bold text-gray-800 font-mono break-all">
                                {orderDetails.txnId}
                            </p>
                        </div>

                        {/* Payment Method */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-600 mb-2">
                                Payment Method
                            </h3>
                            <p className="text-lg font-bold text-gray-800 capitalize">
                                {orderDetails.method === 'cod'
                                    ? 'Cash on Delivery'
                                    : orderDetails.method === 'upi'
                                        ? 'UPI'
                                        : 'Credit Card'}
                            </p>
                        </div>
                    </div>

                    {/* Amount section */}
                    <div className="text-center mb-8">
                        <p className="text-sm font-semibold text-gray-600 mb-2">
                            Total Amount Paid
                        </p>
                        <p className="text-4xl font-bold text-green-600">
                            {formatPrice(orderDetails.total)}
                        </p>
                    </div>

                    {/* Status badges */}
                    <div className="grid grid-cols-3 gap-4">
                        {/* Payment status */}
                        <div className="bg-green-50 p-4 rounded-lg text-center">
                            <p className="text-sm font-semibold text-gray-600 mb-1">
                                Payment
                            </p>
                            <p className="text-lg font-bold text-green-600">✓ Successful</p>
                        </div>

                        {/* Order status */}
                        <div className="bg-blue-50 p-4 rounded-lg text-center">
                            <p className="text-sm font-semibold text-gray-600 mb-1">
                                Order Status
                            </p>
                            <p className="text-lg font-bold text-blue-600">Confirmed</p>
                        </div>

                        {/* Delivery status */}
                        <div className="bg-yellow-50 p-4 rounded-lg text-center">
                            <p className="text-sm font-semibold text-gray-600 mb-1">
                                Delivery
                            </p>
                            <p className="text-lg font-bold text-yellow-600">Pending</p>
                        </div>
                    </div>
                </div>

                {/* ==========================================
            INFORMATION SECTION
            ========================================== */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                    <h3 className="font-semibold text-blue-900 mb-4">
                        What Happens Next?
                    </h3>
                    <ul className="space-y-3 text-blue-800">
                        <li className="flex items-start gap-3">
                            <span className="text-xl mt-1">📧</span>
                            <span>
                                You'll receive an order confirmation email shortly with order
                                details
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-xl mt-1">📦</span>
                            <span>
                                Your order will be packed and dispatched within 24 hours
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-xl mt-1">🚚</span>
                            <span>
                                You'll receive delivery updates via SMS and email
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-xl mt-1">📞</span>
                            <span>
                                Need help? Contact our support team on 1800-SHOP-HUB
                            </span>
                        </li>
                    </ul>
                </div>

                {/* ==========================================
            RETURN POLICY
            ========================================== */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
                    <h3 className="font-semibold text-gray-900 mb-3">
                        30-Day Returns Policy
                    </h3>
                    <p className="text-gray-700 text-sm mb-3">
                        Not satisfied with your purchase? You can return it within 30 days
                        for a full refund.
                    </p>
                    <ul className="text-gray-700 text-sm space-y-1">
                        <li>✓ Free returns within 30 days</li>
                        <li>✓ Full refund upon return</li>
                        <li>✓ No questions asked</li>
                    </ul>
                </div>

                {/* ==========================================
            ACTION BUTTONS
            ========================================== */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* View Orders button */}
                    <Link
                        to="/orders"
                        className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        View Orders
                        <FaArrowRight />
                    </Link>

                    {/* Continue Shopping button */}
                    <Link
                        to="/products"
                        className="flex items-center justify-center gap-2 bg-white border-2 border-indigo-600 text-indigo-600 font-bold py-3 px-6 rounded-lg hover:bg-indigo-50 transition-colors"
                    >
                        Continue Shopping
                        <FaArrowRight />
                    </Link>
                </div>

                {/* Back to home button */}
                <div className="mt-6 text-center">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold"
                    >
                        <FaHome />
                        Back to Home
                    </Link>
                </div>

                {/* Support note */}
                <div className="mt-12 pt-8 border-t border-gray-200 text-center">
                    <p className="text-gray-600 mb-4">
                        Have questions about your order?
                    </p>
                    <div className="space-y-2">
                        <p className="text-gray-700 font-semibold">
                            📞 Support: 1800-SHOP-HUB
                        </p>
                        <p className="text-gray-700 font-semibold">
                            📧 Email: support@shophub.com
                        </p>
                        <p className="text-gray-700 font-semibold">
                            ⏰ Available 24/7
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
