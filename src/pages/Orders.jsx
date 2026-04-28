// Orders Page - displays user's order history from Firestore
// Shows all past orders with status and details

import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getUserOrders } from '../firebase/firestore';
import { formatPrice } from '../utils/priceFormatter';
import { FaBox, FaTruck, FaCheckCircle, FaClock } from 'react-icons/fa';

const Orders = () => {
    // Get user from auth
    const { user, loading: authLoading } = useAuth();

    // State for orders
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch user's orders from Firestore when component mounts or user changes
    useEffect(() => {
        if (authLoading || !user) {
            return;
        }

        const loadOrders = async () => {
            try {
                setLoading(true);
                // Get all orders for this user from Firestore
                const userOrders = await getUserOrders(user.uid);
                setOrders(userOrders);
            } catch (err) {
                console.error('Error loading orders:', err);
                setError('Failed to load orders');
            } finally {
                setLoading(false);
            }
        };

        loadOrders();
    }, [user, authLoading]);

    // ==========================================
    // STATUS BADGE COMPONENT
    // ==========================================
    // Shows different badge based on order status
    const StatusBadge = ({ status }) => {
        const statusConfig = {
            pending: {
                bg: 'bg-yellow-100',
                text: 'text-yellow-800',
                icon: FaClock,
                label: 'Pending',
            },
            confirmed: {
                bg: 'bg-blue-100',
                text: 'text-blue-800',
                icon: FaBox,
                label: 'Confirmed',
            },
            shipped: {
                bg: 'bg-purple-100',
                text: 'text-purple-800',
                icon: FaTruck,
                label: 'Shipped',
            },
            delivered: {
                bg: 'bg-green-100',
                text: 'text-green-800',
                icon: FaCheckCircle,
                label: 'Delivered',
            },
        };

        const config = statusConfig[status] || statusConfig.pending;
        const Icon = config.icon;

        return (
            <div className={`flex items-center gap-2 ${config.bg} ${config.text} px-3 py-1 rounded-full text-sm font-semibold`}>
                <Icon size={14} />
                {config.label}
            </div>
        );
    };

    // Loading state
    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading orders...</p>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-500 mb-4">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Page title */}
                <h1 className="text-4xl font-bold text-gray-800 mb-8">My Orders</h1>

                {/* Empty orders state */}
                {orders.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <div className="text-6xl mb-4">📦</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            No orders yet
                        </h2>
                        <p className="text-gray-600 mb-6">
                            You haven't placed any orders yet. Start shopping now!
                        </p>
                        <a
                            href="/products"
                            className="inline-block bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700"
                        >
                            Shop Now
                        </a>
                    </div>
                ) : (
                    // Orders list
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden"
                            >
                                {/* Order header */}
                                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                        {/* Order ID */}
                                        <div>
                                            <p className="text-xs text-gray-600 font-semibold mb-1">
                                                Order ID
                                            </p>
                                            <p className="text-sm font-mono text-gray-800 break-all">
                                                {order.id}
                                            </p>
                                        </div>

                                        {/* Order Date */}
                                        <div>
                                            <p className="text-xs text-gray-600 font-semibold mb-1">
                                                Date
                                            </p>
                                            <p className="text-sm text-gray-800">
                                                {order.createdAt
                                                    ? new Date(order.createdAt.toDate()).toLocaleDateString('en-IN')
                                                    : 'N/A'}
                                            </p>
                                        </div>

                                        {/* Status */}
                                        <div>
                                            <p className="text-xs text-gray-600 font-semibold mb-1">
                                                Status
                                            </p>
                                            <StatusBadge status={order.status} />
                                        </div>

                                        {/* Total */}
                                        <div>
                                            <p className="text-xs text-gray-600 font-semibold mb-1">
                                                Total
                                            </p>
                                            <p className="text-sm font-bold text-indigo-600">
                                                {formatPrice(order.total)}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Order items */}
                                <div className="px-6 py-4">
                                    <p className="text-sm font-semibold text-gray-800 mb-3">
                                        Items ({order.items.length})
                                    </p>

                                    <div className="space-y-2">
                                        {order.items.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex justify-between text-sm text-gray-700"
                                            >
                                                <span>
                                                    {item.name}
                                                    <span className="text-gray-500 ml-2">
                                                        × {item.quantity}
                                                    </span>
                                                </span>
                                                <span className="font-semibold">
                                                    {formatPrice(item.price * item.quantity)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Order footer with payment info */}
                                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {/* Payment method */}
                                        <div>
                                            <p className="text-xs text-gray-600 font-semibold mb-1">
                                                Payment Method
                                            </p>
                                            <p className="text-sm text-gray-800 capitalize">
                                                {order.paymentMethod === 'cod'
                                                    ? 'Cash on Delivery'
                                                    : order.paymentMethod === 'upi'
                                                        ? 'UPI'
                                                        : 'Credit Card'}
                                            </p>
                                        </div>

                                        {/* Transaction ID */}
                                        <div>
                                            <p className="text-xs text-gray-600 font-semibold mb-1">
                                                Transaction ID
                                            </p>
                                            <p className="text-sm text-gray-800 font-mono break-all">
                                                {order.txnId || 'N/A'}
                                            </p>
                                        </div>

                                        {/* Delivery address */}
                                        <div>
                                            <p className="text-xs text-gray-600 font-semibold mb-1">
                                                Delivery To
                                            </p>
                                            <p className="text-sm text-gray-800">
                                                {order.billingInfo?.address}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action buttons */}
                                <div className="px-6 py-4 bg-white flex gap-3">
                                    <button className="flex-1 bg-indigo-50 text-indigo-600 font-semibold py-2 px-4 rounded-lg hover:bg-indigo-100 transition-colors">
                                        View Details
                                    </button>
                                    {order.status === 'delivered' && (
                                        <>
                                            <button className="flex-1 bg-gray-100 text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                                                Return
                                            </button>
                                            <button className="flex-1 bg-blue-50 text-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-blue-100 transition-colors">
                                                Reorder
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
