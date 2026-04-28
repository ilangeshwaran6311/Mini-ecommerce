// Wishlist Page - shows products user has saved for later
// Allows adding/removing items from wishlist

import React, { useState, useEffect } from 'react';
import { FaTrash, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { getUserWishlist, getProductById, removeFromWishlist } from '../firebase/firestore';
import { formatPrice } from '../utils/priceFormatter';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const Wishlist = () => {
    // Get user from auth
    const { user, loading: authLoading } = useAuth();

    // Get cart functions
    const { addToCart } = useCart();

    // State for wishlist products
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load wishlist items when component mounts or user changes
    useEffect(() => {
        if (authLoading || !user) {
            return;
        }

        const loadWishlist = async () => {
            try {
                setLoading(true);
                // Get user's wishlist (array of product IDs)
                const wishlist = await getUserWishlist(user.uid);

                if (!wishlist || wishlist.productIds.length === 0) {
                    setProducts([]);
                    setLoading(false);
                    return;
                }

                // Fetch all product details for each ID in wishlist
                const wishlistProducts = await Promise.all(
                    wishlist.productIds.map(async (productId) => {
                        try {
                            return await getProductById(productId);
                        } catch (err) {
                            console.error(`Error loading product ${productId}:`, err);
                            return null;
                        }
                    })
                );

                // Filter out any null products (deleted items)
                const validProducts = wishlistProducts.filter(p => p !== null);
                setProducts(validProducts);
            } catch (err) {
                console.error('Error loading wishlist:', err);
                setError('Failed to load wishlist');
                toast.error('Failed to load wishlist');
            } finally {
                setLoading(false);
            }
        };

        loadWishlist();
    }, [user, authLoading]);

    // ==========================================
    // HANDLE REMOVE FROM WISHLIST
    // ==========================================
    const handleRemoveFromWishlist = async (productId) => {
        try {
            // Remove from database
            await removeFromWishlist(user.uid, productId);

            // Update local state - filter out the removed product
            setProducts(products.filter(p => p.id !== productId));

            toast.success('Removed from wishlist');
        } catch (error) {
            console.error('Error removing from wishlist:', error);
            toast.error('Failed to remove from wishlist');
        }
    };

    // ==========================================
    // HANDLE ADD TO CART
    // ==========================================
    const handleAddToCart = (product) => {
        addToCart(product);
        toast.success(`${product.name} added to cart!`);
    };

    // Loading state
    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading wishlist...</p>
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
                <h1 className="text-4xl font-bold text-gray-800 mb-8">My Wishlist</h1>

                {/* Empty wishlist state */}
                {products.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <div className="text-6xl mb-4">❤️</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Your wishlist is empty
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Save your favorite products to view them later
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
                    // Wishlist items grid
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden"
                            >
                                {/* Product image */}
                                <Link
                                    to={`/product/${product.id}`}
                                    className="block overflow-hidden bg-gray-100 h-48 relative group"
                                >
                                    <img
                                        src={product.images?.[0] || '/placeholder.jpg'}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    {/* Category badge */}
                                    <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                        {product.category}
                                    </div>
                                </Link>

                                {/* Product info */}
                                <div className="p-4">
                                    {/* Product name */}
                                    <Link
                                        to={`/product/${product.id}`}
                                        className="font-semibold text-gray-800 hover:text-indigo-600 line-clamp-2 mb-2"
                                    >
                                        {product.name}
                                    </Link>

                                    {/* Rating */}
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="flex text-yellow-400 text-sm">
                                            {'★'.repeat(Math.floor(product.rating || 4))}
                                        </div>
                                        <span className="text-xs text-gray-500">
                                            ({product.rating || 4}/5)
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <div className="mb-4">
                                        <p className="text-2xl font-bold text-indigo-600">
                                            {formatPrice(product.price)}
                                        </p>
                                        {product.originalPrice && (
                                            <p className="text-sm text-gray-400 line-through">
                                                {formatPrice(product.originalPrice)}
                                            </p>
                                        )}
                                    </div>

                                    {/* Stock status */}
                                    <div className="mb-4">
                                        {product.stock > 0 ? (
                                            <p className="text-sm text-green-600 font-semibold">
                                                ✓ In Stock
                                            </p>
                                        ) : (
                                            <p className="text-sm text-red-600 font-semibold">
                                                Out of Stock
                                            </p>
                                        )}
                                    </div>

                                    {/* Action buttons */}
                                    <div className="space-y-2">
                                        {/* Add to cart button */}
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            disabled={product.stock <= 0}
                                            className={`
                        w-full flex items-center justify-center gap-2
                        font-semibold py-2 px-4 rounded-lg transition-all
                        ${product.stock > 0
                                                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                }
                      `}
                                        >
                                            <FaShoppingCart size={16} />
                                            Add to Cart
                                        </button>

                                        {/* Remove from wishlist button */}
                                        <button
                                            onClick={() => handleRemoveFromWishlist(product.id)}
                                            className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-2 px-4 rounded-lg hover:bg-red-100 transition-colors"
                                        >
                                            <FaTrash size={16} />
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
