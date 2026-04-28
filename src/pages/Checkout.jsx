// Checkout Page - payment processing
// Displays order summary and payment form
// Saves order to Firestore on successful payment

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import MockPaymentForm from '../components/MockPaymentForm';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { calculateCartTotal, formatPrice } from '../utils/priceFormatter';
import { createOrder } from '../firebase/firestore';

const Checkout = () => {
    // Get cart data
    const { cartItems, clearCart, getSubtotal } = useCart();

    // Get user info
    const { user } = useAuth();

    // Navigation
    const navigate = useNavigate();

    // Billing information state
    const [billingInfo, setBillingInfo] = useState({
        fullName: user?.displayName || '',
        email: user?.email || '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
    });

    // Validation errors
    const [errors, setErrors] = useState({});

    // Processing state
    const [processing, setProcessing] = useState(false);

    // Calculate totals
    const totals = calculateCartTotal(cartItems);

    // ==========================================
    // VALIDATE BILLING INFORMATION
    // ==========================================
    const validateBillingInfo = () => {
        const newErrors = {};

        // Required fields
        if (!billingInfo.fullName.trim())
            newErrors.fullName = 'Full name is required';
        if (!billingInfo.email.trim()) newErrors.email = 'Email is required';
        if (!billingInfo.phone.trim()) newErrors.phone = 'Phone is required';
        if (!billingInfo.address.trim()) newErrors.address = 'Address is required';
        if (!billingInfo.city.trim()) newErrors.city = 'City is required';
        if (!billingInfo.state.trim()) newErrors.state = 'State is required';
        if (!billingInfo.pincode.trim()) newErrors.pincode = 'Pincode is required';

        // Validate phone (10 digits)
        if (billingInfo.phone && !/^\d{10}$/.test(billingInfo.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Phone must be 10 digits';
        }

        // Validate pincode (6 digits)
        if (billingInfo.pincode && !/^\d{6}$/.test(billingInfo.pincode)) {
            newErrors.pincode = 'Pincode must be 6 digits';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // ==========================================
    // HANDLE BILLING INFO CHANGE
    // ==========================================
    const handleBillingChange = (e) => {
        const { name, value } = e.target;
        setBillingInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    // ==========================================
    // HANDLE PAYMENT SUCCESS
    // ==========================================
    const handlePaymentSuccess = async (paymentData) => {
        try {
            setProcessing(true);

            // Validate billing info before saving order
            if (!validateBillingInfo()) {
                toast.error('Please fill all billing details');
                setProcessing(false);
                return;
            }

            // Prepare order data for Firestore
            const orderData = {
                items: cartItems.map((item) => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                })),
                subtotal: totals.subtotal,
                gst: totals.gst,
                total: totals.total,
                status: 'confirmed', // Order confirmed after payment
                paymentMethod: paymentData.method,
                paymentStatus: 'success',
                txnId: paymentData.txnId,
                billingInfo: billingInfo,
                createdAt: new Date(),
            };

            // Save order to Firestore
            const orderId = await createOrder(user.uid, orderData);

            // Clear cart after successful order
            clearCart();

            // Redirect to success page with order ID
            navigate('/order-success', {
                state: {
                    orderId,
                    txnId: paymentData.txnId,
                    total: totals.total,
                    method: paymentData.method,
                },
            });
        } catch (error) {
            console.error('Error creating order:', error);
            toast.error('Failed to save order. Please contact support.');
        } finally {
            setProcessing(false);
        }
    };

    // ==========================================
    // HANDLE PAYMENT FAIL
    // ==========================================
    const handlePaymentFail = (reason) => {
        console.error('Payment failed:', reason);
        // Don't clear cart on payment failure - user can try again
    };

    // Redirect if cart is empty
    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Page title */}
                <h1 className="text-4xl font-bold text-gray-800 mb-8">
                    Checkout
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left side - Forms */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* ==========================================
                BILLING ADDRESS SECTION
                ========================================== */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                                Billing Address
                            </h2>

                            <div className="space-y-4">
                                {/* Full name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={billingInfo.fullName}
                                        onChange={handleBillingChange}
                                        className={`
                      w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600
                      ${errors.fullName ? 'border-red-500' : 'border-gray-300'}
                    `}
                                        placeholder="John Doe"
                                    />
                                    {errors.fullName && (
                                        <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={billingInfo.email}
                                        onChange={handleBillingChange}
                                        disabled
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={billingInfo.phone}
                                        onChange={handleBillingChange}
                                        placeholder="9876543210"
                                        className={`
                      w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600
                      ${errors.phone ? 'border-red-500' : 'border-gray-300'}
                    `}
                                    />
                                    {errors.phone && (
                                        <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                                    )}
                                </div>

                                {/* Address */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Street Address *
                                    </label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={billingInfo.address}
                                        onChange={handleBillingChange}
                                        placeholder="123 Main Street"
                                        className={`
                      w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600
                      ${errors.address ? 'border-red-500' : 'border-gray-300'}
                    `}
                                    />
                                    {errors.address && (
                                        <p className="text-red-500 text-xs mt-1">{errors.address}</p>
                                    )}
                                </div>

                                {/* City, State, Pincode */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {/* City */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                                            City *
                                        </label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={billingInfo.city}
                                            onChange={handleBillingChange}
                                            placeholder="Mumbai"
                                            className={`
                        w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600
                        ${errors.city ? 'border-red-500' : 'border-gray-300'}
                      `}
                                        />
                                        {errors.city && (
                                            <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                                        )}
                                    </div>

                                    {/* State */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                                            State *
                                        </label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={billingInfo.state}
                                            onChange={handleBillingChange}
                                            placeholder="Maharashtra"
                                            className={`
                        w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600
                        ${errors.state ? 'border-red-500' : 'border-gray-300'}
                      `}
                                        />
                                        {errors.state && (
                                            <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                                        )}
                                    </div>

                                    {/* Pincode */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                                            Pincode *
                                        </label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            value={billingInfo.pincode}
                                            onChange={handleBillingChange}
                                            placeholder="400001"
                                            className={`
                        w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600
                        ${errors.pincode ? 'border-red-500' : 'border-gray-300'}
                      `}
                                        />
                                        {errors.pincode && (
                                            <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ==========================================
                PAYMENT SECTION
                ========================================== */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                                Payment Method
                            </h2>

                            {/* Mock Payment Form */}
                            <MockPaymentForm
                                onPaymentSuccess={handlePaymentSuccess}
                                onPaymentFail={handlePaymentFail}
                                amount={formatPrice(totals.total)}
                            />
                        </div>
                    </div>

                    {/* Right side - Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow sticky top-4 p-6">
                            {/* Order summary title */}
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                                Order Summary
                            </h2>

                            {/* Items in order */}
                            <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 max-h-60 overflow-y-auto">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex justify-between text-sm">
                                        <span className="text-gray-700">
                                            {item.name} <span className="text-gray-500">x{item.quantity}</span>
                                        </span>
                                        <span className="font-semibold text-gray-800">
                                            {formatPrice(item.price * item.quantity)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Price breakdown */}
                            <div className="space-y-3 mb-6">
                                {/* Subtotal */}
                                <div className="flex justify-between text-gray-700">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(totals.subtotal)}</span>
                                </div>

                                {/* Shipping */}
                                <div className="flex justify-between text-gray-700">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-semibold">FREE</span>
                                </div>

                                {/* GST */}
                                <div className="bg-blue-50 p-3 rounded mb-3">
                                    <div className="flex justify-between mb-1 text-sm">
                                        <span className="text-gray-700 font-semibold">GST (18%)</span>
                                        <span className="font-semibold">
                                            {formatPrice(totals.gst)}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 text-xs">
                                        Including applicable taxes
                                    </p>
                                </div>
                            </div>

                            {/* Total */}
                            <div className="border-t border-gray-200 pt-4 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-lg font-bold text-gray-800">Total</span>
                                    <span className="text-2xl font-bold text-indigo-600">
                                        {formatPrice(totals.total)}
                                    </span>
                                </div>
                            </div>

                            {/* Security badges */}
                            <div className="space-y-2 text-sm text-gray-600">
                                <p className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span> Secure Checkout
                                </p>
                                <p className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span> Money-back Guarantee
                                </p>
                                <p className="flex items-center gap-2">
                                    <span className="text-green-500">✓</span> Free Returns
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
