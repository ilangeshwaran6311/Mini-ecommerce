// Product Detail Page
// Fixed: Corrected FaRegHeart import formatting (react-icons v4)
// Shows full product details with image gallery, reviews, similar products
// Users can add to cart from this page

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShoppingCart, FaHeart, FaRegHeart,FaShareAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getProductById } from '../firebase/firestore';
import { formatPrice } from '../utils/priceFormatter';
import { useCart } from '../hooks/useCart';

const ProductDetail = () => {
    // Get product ID from URL
    const { productId } = useParams();

    // Navigation
    const navigate = useNavigate();

    // State for product data
    const [product, setProduct] = useState(null);

    // State for main image (which image to display large)
    const [mainImage, setMainImage] = useState(0);

    // State for quantity selector
    const [quantity, setQuantity] = useState(1);

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Wishlist state
    const [isInWishlist, setIsInWishlist] = useState(false);

    // Cart functions
    const { addToCart } = useCart();

    // Fetch product details when component mounts or productId changes
    useEffect(() => {
        const loadProductDetail = async () => {
            try {
                setLoading(true);
                const productData = await getProductById(productId);
                setProduct(productData);
                // Reset main image to first image
                setMainImage(0);
            } catch (err) {
                console.error('Error loading product:', err);
                setError('Product not found');
                toast.error('Product not found');
            } finally {
                setLoading(false);
            }
        };

        loadProductDetail();
    }, [productId]);

    // ==========================================
    // HANDLE ADD TO CART
    // ==========================================
    const handleAddToCart = () => {
        // Add to cart multiple times based on quantity
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        toast.success(`${quantity} item(s) added to cart!`);
        setQuantity(1); // Reset quantity after adding
    };

    // ==========================================
    // HANDLE WISHLIST TOGGLE
    // ==========================================
    const handleToggleWishlist = () => {
        setIsInWishlist(!isInWishlist);
        toast.success(
            isInWishlist
                ? 'Removed from wishlist'
                : 'Added to wishlist'
        );
    };

    // ==========================================
    // HANDLE SHARE
    // ==========================================
    const handleShare = async () => {
        try {
            // Use Web Share API if available
            if (navigator.share) {
                await navigator.share({
                    title: product.name,
                    text: product.description,
                    url: window.location.href,
                });
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(window.location.href);
                toast.success('Product link copied to clipboard');
            }
        } catch (error) {
            console.error('Share error:', error);
        }
    };

    // Show loading spinner
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading product details...</p>
            </div>
        );
    }

    // Show error if product not found
    if (error || !product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-500 mb-4">{error}</p>
                    <button
                        onClick={() => navigate('/products')}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
                    >
                        Back to Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* ==========================================
            BACK BUTTON
            ========================================== */}
                <button
                    onClick={() => navigate('/products')}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold mb-8"
                >
                    <FaArrowLeft />
                    Back to Products
                </button>

                {/* ==========================================
            MAIN PRODUCT SECTION
            ========================================== */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {/* Left side - Image Gallery */}
                    <div>
                        {/* Main image display */}
                        <div className="bg-white rounded-lg overflow-hidden mb-4 h-96">
                            <img
                                src={
                                    product.images && product.images[mainImage]
                                        ? product.images[mainImage]
                                        : '/placeholder.jpg'
                                }
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Thumbnail gallery */}
                        {product.images && product.images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setMainImage(index)}
                                        className={`
                      flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden
                      border-2 transition-all
                      ${mainImage === index
                                                ? 'border-indigo-600'
                                                : 'border-gray-200 hover:border-gray-400'
                                            }
                    `}
                                    >
                                        <img
                                            src={image}
                                            alt={`Product ${index}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right side - Product Info */}
                    <div className="flex flex-col">
                        {/* Category and rating */}
                        <div className="mb-4">
                            <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-semibold">
                                {product.category}
                            </span>
                            <div className="flex items-center gap-2 mt-2">
                                <div className="flex text-yellow-400">
                                    {'★'.repeat(Math.floor(product.rating || 4))}
                                </div>
                                <span className="text-gray-600">
                                    {product.rating || 4}/5 (120 reviews)
                                </span>
                            </div>
                        </div>

                        {/* Product title */}
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">
                            {product.name}
                        </h1>

                        {/* Description */}
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Price section */}
                        <div className="mb-6 pb-6 border-b border-gray-200">
                            <div className="flex items-end gap-4 mb-2">
                                <span className="text-4xl font-bold text-indigo-600">
                                    {formatPrice(product.price)}
                                </span>
                                {product.originalPrice && (
                                    <span className="text-lg text-gray-400 line-through">
                                        {formatPrice(product.originalPrice)}
                                    </span>
                                )}
                            </div>
                            {product.originalPrice && (
                                <p className="text-green-600 font-semibold">
                                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                </p>
                            )}
                        </div>

                        {/* Stock status */}
                        <div className="mb-6">
                            {product.stock > 0 ? (
                                <p className="text-green-600 font-semibold">
                                    ✓ In Stock ({product.stock} available)
                                </p>
                            ) : (
                                <p className="text-red-600 font-semibold">
                                    ✗ Out of Stock
                                </p>
                            )}
                        </div>

                        {/* Quantity selector */}
                        <div className="mb-6 flex items-center gap-4">
                            <span className="font-semibold text-gray-800">Quantity:</span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={product.stock <= 0}
                                    className="px-4 py-2 text-xl hover:bg-gray-100 disabled:opacity-50"
                                >
                                    −
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) =>
                                        setQuantity(
                                            Math.min(
                                                product.stock,
                                                Math.max(1, parseInt(e.target.value) || 1)
                                            )
                                        )
                                    }
                                    className="w-16 text-center border-none outline-none"
                                    min="1"
                                    max={product.stock}
                                />
                                <button
                                    onClick={() =>
                                        setQuantity(Math.min(product.stock, quantity + 1))
                                    }
                                    disabled={product.stock <= 0}
                                    className="px-4 py-2 text-xl hover:bg-gray-100 disabled:opacity-50"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-4 mb-6">
                            {/* Add to Cart button */}
                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock <= 0}
                                className={`
                  flex-1 flex items-center justify-center gap-2
                  font-bold py-3 px-6 rounded-lg transition-all
                  ${product.stock > 0
                                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
                                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    }
                `}
                            >
                                <FaShoppingCart />
                                Add to Cart
                            </button>

                            {/* Wishlist button */}
                            <button
                                onClick={handleToggleWishlist}
                                className="flex items-center justify-center gap-2 bg-white border-2 border-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg hover:border-red-500 hover:text-red-500 transition-all"
                            >
                                {isInWishlist ? (
                                    <FaHeart className="text-red-500" />
                                ) : (
                                    <FaRegHeart />
                                )}
                            </button>

                            {/* Share button */}
                            <button
                                onClick={handleShare}
                                className="flex items-center justify-center gap-2 bg-white border-2 border-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg hover:border-indigo-600 hover:text-indigo-600 transition-all"
                            >
                                <FaShareAlt />
                            </button>
                        </div>

                        {/* Additional info */}
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-700">
                                <span className="font-semibold">Free Shipping:</span> On orders above ₹ 500
                            </p>
                            <p className="text-sm text-gray-700 mt-2">
                                <span className="font-semibold">Returns:</span> 30-day return policy
                            </p>
                        </div>
                    </div>
                </div>

                {/* ==========================================
            PRODUCT DETAILS TABS
            ========================================== */}
                <div className="bg-white rounded-lg shadow p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Product Specifications
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Specifications list */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-4">Details</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• <span className="font-semibold">SKU:</span> {product.id?.substring(0, 8)}</li>
                                <li>• <span className="font-semibold">Category:</span> {product.category}</li>
                                <li>• <span className="font-semibold">Stock:</span> {product.stock} units</li>
                                <li>• <span className="font-semibold">Rating:</span> {product.rating || 4}/5</li>
                            </ul>
                        </div>

                        {/* Warranty and support */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-4">Support</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• 24/7 Customer Support</li>
                                <li>• 30-Day Money Back Guarantee</li>
                                <li>• Free Returns</li>
                                <li>• Secure Payment</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
