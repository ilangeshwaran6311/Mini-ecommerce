// Mock Payment Form Component
// Fixed: FaRupeeSign added (was using non-existent FaIndianRupeeSign)
// Simulates credit card, UPI, and COD payment methods
// For demonstration purposes only (no real payment processing)

// Fixed imports: FaRupeeSign added for COD payment method (react-icons v4)
import React, { useState } from 'react';
import { FaCreditCard, FaMobileAlt, FaCheck, FaSpinner, FaRupeeSign } from 'react-icons/fa';
import { toast } from 'react-toastify';

const MockPaymentForm = ({ onPaymentSuccess, onPaymentFail, amount }) => {
    // Selected payment method
    const [paymentMethod, setPaymentMethod] = useState('card');

    // Card payment state
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCVV, setCardCVV] = useState('');
    const [cardName, setCardName] = useState('');

    // UPI payment state
    const [upiId, setUpiId] = useState('');

    // Processing state
    const [processing, setProcessing] = useState(false);

    // ==========================================
    // HANDLE CARD NUMBER INPUT
    // ==========================================
    // Auto-formats: 4111111111111111 -> 4111 1111 1111 1111
    const handleCardNumberChange = (e) => {
        let value = e.target.value.replace(/\s/g, ''); // Remove spaces
        value = value.slice(0, 16); // Max 16 digits

        // Add space every 4 digits
        const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
        setCardNumber(formatted);
    };

    // ==========================================
    // HANDLE EXPIRY INPUT
    // ==========================================
    // Format: MM/YY
    const handleExpiryChange = (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Only digits
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4); // MM/YY format
        }
        setCardExpiry(value.slice(0, 5)); // Max 5 characters (MM/YY)
    };

    // ==========================================
    // HANDLE CVV INPUT
    // ==========================================
    // Max 3-4 digits
    const handleCVVChange = (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Only digits
        setCardCVV(value.slice(0, 4)); // Max 4 digits
    };

    // ==========================================
    // VALIDATE CARD PAYMENT
    // ==========================================
    const validateCard = () => {
        // Remove spaces for validation
        const cardNum = cardNumber.replace(/\s/g, '');

        // Check all fields are filled
        if (!cardNum || !cardExpiry || !cardCVV || !cardName) {
            toast.error('Please fill all card details');
            return false;
        }

        // Validate card number length (should be 16 digits)
        if (cardNum.length !== 16) {
            toast.error('Card number must be 16 digits');
            return false;
        }

        // Validate expiry format
        if (!cardExpiry.match(/^\d{2}\/\d{2}$/)) {
            toast.error('Expiry format should be MM/YY');
            return false;
        }

        // Validate CVV (3-4 digits)
        if (cardCVV.length < 3) {
            toast.error('CVV must be 3-4 digits');
            return false;
        }

        // Validate cardholder name
        if (cardName.trim().length < 3) {
            toast.error('Please enter valid cardholder name');
            return false;
        }

        return true;
    };

    // ==========================================
    // VALIDATE UPI PAYMENT
    // ==========================================
    const validateUPI = () => {
        // UPI ID format: username@bankname (e.g., john@okhdfcbank)
        const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/;

        if (!upiId.trim()) {
            toast.error('Please enter UPI ID');
            return false;
        }

        if (!upiRegex.test(upiId)) {
            toast.error('Please enter valid UPI ID (e.g., name@bankname)');
            return false;
        }

        return true;
    };

    // ==========================================
    // PROCESS PAYMENT
    // ==========================================
    const handlePayment = async () => {
        try {
            // Validate based on payment method
            let isValid = false;

            if (paymentMethod === 'card') {
                isValid = validateCard();
            } else if (paymentMethod === 'upi') {
                isValid = validateUPI();
            } else if (paymentMethod === 'cod') {
                // COD doesn't need validation
                isValid = true;
            }

            if (!isValid) return;

            // Start processing
            setProcessing(true);

            // Simulate 2-second API call
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // Determine if payment succeeds or fails
            let success = false;
            let failReason = '';

            if (paymentMethod === 'card') {
                // Test card numbers
                const cardNum = cardNumber.replace(/\s/g, '');

                // Success card: 4111111111111111
                if (cardNum === '4111111111111111') {
                    success = true;
                }
                // Fail card: 4000000000000002
                else if (cardNum === '4000000000000002') {
                    success = false;
                    failReason = 'Card declined by bank';
                }
                // Any other card fails too
                else {
                    success = false;
                    failReason = 'Invalid test card number';
                }
            } else if (paymentMethod === 'upi') {
                // Randomly succeed/fail for UPI (70% success rate)
                success = Math.random() > 0.3;
                if (!success) {
                    failReason = 'UPI request timeout. Please try again.';
                }
            } else if (paymentMethod === 'cod') {
                // COD always succeeds
                success = true;
            }

            // Stop processing
            setProcessing(false);

            // Call appropriate callback
            if (success) {
                // Generate fake transaction ID
                const txnId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();

                // Show success toast
                toast.success('Payment successful!');

                // Call success callback with transaction ID
                onPaymentSuccess({
                    txnId,
                    method: paymentMethod,
                    amount,
                    timestamp: new Date(),
                });
            } else {
                // Show error toast
                toast.error(failReason || 'Payment failed. Please try again.');

                // Call fail callback
                onPaymentFail(failReason);
            }
        } catch (error) {
            setProcessing(false);
            console.error('Payment error:', error);
            toast.error('Something went wrong');
            onPaymentFail(error.message);
        }
    };

    return (
        <div className="space-y-6">
            {/* ==========================================
          PAYMENT METHOD SELECTOR
          ========================================== */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Credit Card option */}
                <button
                    onClick={() => setPaymentMethod('card')}
                    className={`
            p-4 rounded-lg border-2 transition-all text-left
            ${paymentMethod === 'card'
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }
          `}
                >
                    <div className="flex items-center gap-2 font-semibold text-gray-800">
                        <FaCreditCard />
                        Credit Card
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                        Test: 4111111111111111
                    </p>
                </button>

                {/* UPI option */}
                <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`
            p-4 rounded-lg border-2 transition-all text-left
            ${paymentMethod === 'upi'
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }
          `}
                >
                    <div className="flex items-center gap-2 font-semibold text-gray-800">
                        <FaMobileAlt />
                        UPI
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                        Direct bank transfer
                    </p>
                </button>

                {/* Cash on Delivery option */}
                <button
                    onClick={() => setPaymentMethod('cod')}
                    className={`
            p-4 rounded-lg border-2 transition-all text-left
            ${paymentMethod === 'cod'
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }
          `}
                >
                    <div className="flex items-center gap-2 font-semibold text-gray-800">
                        <FaRupeeSign />
                        COD
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                        Pay at delivery
                    </p>
                </button>
            </div>

            {/* ==========================================
          PAYMENT FORM (based on selected method)
          ========================================== */}

            {/* CREDIT CARD FORM */}
            {paymentMethod === 'card' && (
                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                    {/* Card holder name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Cardholder Name
                        </label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                    </div>

                    {/* Card number - auto formatted XXXX XXXX XXXX XXXX */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            Card Number
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="4111 1111 1111 1111"
                                value={cardNumber}
                                onChange={handleCardNumberChange}
                                maxLength="19"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 font-mono"
                            />
                            <FaCreditCard className="absolute right-3 top-3 text-gray-400" />
                        </div>
                        <p className="text-xs text-blue-600 mt-1">
                            Test: 4111111111111111 (success) or 4000000000000002 (decline)
                        </p>
                    </div>

                    {/* Expiry and CVV */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Expiry date MM/YY */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-800 mb-2">
                                Expiry Date
                            </label>
                            <input
                                type="text"
                                placeholder="MM/YY"
                                value={cardExpiry}
                                onChange={handleExpiryChange}
                                maxLength="5"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 font-mono"
                            />
                        </div>

                        {/* CVV */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-800 mb-2">
                                CVV
                            </label>
                            <input
                                type="text"
                                placeholder="123"
                                value={cardCVV}
                                onChange={handleCVVChange}
                                maxLength="4"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 font-mono"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* UPI FORM */}
            {paymentMethod === 'upi' && (
                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                            UPI ID
                        </label>
                        <input
                            type="text"
                            placeholder="yourname@bankname"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value.toLowerCase())}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                        <p className="text-xs text-gray-600 mt-2">
                            Example: john@okhdfcbank, priya@okaxis
                        </p>
                    </div>
                </div>
            )}

            {/* COD MESSAGE */}
            {paymentMethod === 'cod' && (
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                    <p className="text-green-800 font-semibold">
                        ✓ Pay when your order arrives
                    </p>
                    <p className="text-green-700 text-sm mt-1">
                        No advance payment needed. Pay the delivery executive when you receive your package.
                    </p>
                </div>
            )}

            {/* ==========================================
          PAY BUTTON WITH PROCESSING SPINNER
          ========================================== */}
            <button
                onClick={handlePayment}
                disabled={processing}
                className={`
          w-full flex items-center justify-center gap-2
          font-bold py-3 px-6 rounded-lg transition-all
          ${processing
                        ? 'bg-gray-400 text-white cursor-not-allowed opacity-70'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
                    }
        `}
            >
                {processing ? (
                    <>
                        <FaSpinner className="animate-spin" />
                        Processing Payment...
                    </>
                ) : (
                    <>
                        <FaCheck />
                        Pay {amount}
                    </>
                )}
            </button>

            {/* Processing message */}
            {processing && (
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-blue-700 text-sm">
                        Please wait while we process your payment...
                    </p>
                </div>
            )}

            {/* Disclaimer */}
            <p className="text-xs text-gray-600 text-center">
                💡 This is a demo payment form. No real payment will be processed.
            </p>
        </div>
    );
};

export default MockPaymentForm;
