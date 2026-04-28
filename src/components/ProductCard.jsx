// Reusable ProductCard component
// Displays a product with image, name, price, and Add to Cart button
// Used in Home.jsx, Products.jsx, and search results

import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaRegHeart } from 'react-icons/fa';
import { formatPrice } from '../utils/priceFormatter';

const ProductCard = ({ product, onAddToCart, onToggleWishlist, isInWishlist = false }) => {
    // Handle "Add to Cart" button click
    const handleAddToCart = (e) => {
        e.preventDefault();  // Prevent Link navigation
        if (onAddToCart) {
            onAddToCart(product);
        }
    };

    // Handle wishlist toggle
    const handleWishlistToggle = (e) => {
        e.preventDefault();  // Prevent Link navigation
        if (onToggleWishlist) {
            onToggleWishlist(product.id);
        }
    };

    return (
        // Link to product detail page
        <Link
            to={`/product/${product.id}`}
            className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
            {/* Product Image Container */}
            <div className="relative overflow-hidden bg-gray-100 h-48">
                {/* Main product image */}
                <img
                    src={product.images && product.images[0] ? product.images[0] : '/placeholder.jpg'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />

                {/* Category badge */}
                <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.category}
                </div>

                {/* Stock status badge */}
                {product.stock > 0 ? (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        In Stock
                    </div>
                ) : (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Out of Stock
                    </div>
                )}

                {/* Wishlist button - positioned at top right */}
                <button
                    onClick={handleWishlistToggle}
                    className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                >
                    {isInWishlist ? (
                        <FaHeart className="text-red-500" size={18} />
                    ) : (
                        <FaRegHeart className="text-gray-600" size={18} />
                    )}
                </button>
            </div>

            {/* Product Info Section */}
            <div className="p-4">
                {/* Product name - truncate to 2 lines */}
                <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2">
                    {product.name}
                </h3>

                {/* Product description - truncate to 1 line */}
                <p className="text-gray-600 text-sm mb-3 line-clamp-1">
                    {product.description}
                </p>

                {/* Rating and reviews */}
                <div className="flex items-center gap-2 mb-3">
                    {/* Star rating */}
                    <div className="flex text-yellow-400">
                        {'★'.repeat(Math.floor(product.rating || 4))}
                    </div>
                    <span className="text-xs text-gray-500">
                        ({product.rating || 4}/5)
                    </span>
                </div>

                {/* Price section */}
                <div className="mb-4">
                    {/* Current price in rupees */}
                    <div className="text-2xl font-bold text-indigo-600 mb-1">
                        {formatPrice(product.price)}
                    </div>

                    {/* Original price with strikethrough (if discount exists) */}
                    {product.originalPrice && (
                        <div className="text-sm text-gray-400 line-through">
                            {formatPrice(product.originalPrice)}
                        </div>
                    )}
                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    disabled={product.stock <= 0}
                    className={`
            w-full flex items-center justify-center gap-2
            font-semibold py-2 px-4 rounded-lg transition-all duration-300
            ${product.stock > 0
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }
          `}
                >
                    <FaShoppingCart size={16} />
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        </Link>
    );
};

export default ProductCard;
