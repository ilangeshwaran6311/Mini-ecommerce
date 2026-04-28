// Home page - landing page with hero banner and featured products
// Shows promotional banner and popular products

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts, addToWishlist, removeFromWishlist, getUserWishlist } from '../firebase/firestore';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
    // Get featured products from Firestore
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Wishlist state
    const [wishlistItems, setWishlistItems] = useState([]);

    // Get cart and auth functions
    const { addToCart } = useCart();
    const { user } = useAuth();

    // Fetch featured products when component mounts
    useEffect(() => {
        const loadFeaturedProducts = async () => {
            try {
                setLoading(true);
                // Get featured products from Firestore
                const featuredProducts = await getFeaturedProducts();
                setProducts(featuredProducts);
            } catch (err) {
                console.error('Error loading featured products:', err);
                setError('Failed to load products');
                toast.error('Failed to load products');
            } finally {
                setLoading(false);
            }
        };

        loadFeaturedProducts();
    }, []);

    // Load wishlist when user changes
    useEffect(() => {
        if (!user) {
            setWishlistItems([]);
            return;
        }

        const loadWishlist = async () => {
            try {
                const wishlist = await getUserWishlist(user.uid);
                setWishlistItems(wishlist?.productIds || []);
            } catch (err) {
                console.error('Error loading wishlist:', err);
            }
        };

        loadWishlist();
    }, [user]);

    // Handle add to cart
    const handleAddToCart = (product) => {
        addToCart(product);
        toast.success(`${product.name} added to cart!`);
    };

    // Handle wishlist toggle
    const handleToggleWishlist = async (productId) => {
        if (!user) {
            toast.error('Please login to add to wishlist');
            return;
        }

        try {
            const isInWishlist = wishlistItems.includes(productId);

            if (isInWishlist) {
                // Remove from wishlist
                await removeFromWishlist(user.uid, productId);
                setWishlistItems(wishlistItems.filter(id => id !== productId));
                toast.success('Removed from wishlist');
            } else {
                // Add to wishlist
                await addToWishlist(user.uid, productId);
                setWishlistItems([...wishlistItems, productId]);
                toast.success('Added to wishlist');
            }
        } catch (err) {
            console.error('Error toggling wishlist:', err);
            toast.error('Failed to update wishlist');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* ==========================================
          HERO BANNER SECTION
          ========================================== */}
            <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    {/* Left side - Text content */}
                    <div>
                        <h1 className="text-5xl md:text-6xl font-bold mb-4">
                            Welcome to ShopHub
                        </h1>
                        <p className="text-lg text-indigo-100 mb-6">
                            Discover amazing products at unbeatable prices. Shop now and get exclusive deals!
                        </p>

                        {/* Call to Action Button */}
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-white text-indigo-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            Shop Now
                            <FaArrowRight />
                        </Link>
                    </div>

                    {/* Right side - Hero image */}
                    <div className="hidden md:flex justify-center">
                        <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-2xl">
                            {/* Placeholder for hero image */}
                            <div className="text-6xl">🛍️</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==========================================
          FEATURES SECTION
          ========================================== */}
            <section className="py-12 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Feature 1 */}
                        <div className="text-center">
                            <div className="text-4xl mb-4">🚚</div>
                            <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
                            <p className="text-gray-600">Get your orders delivered quickly and safely</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="text-center">
                            <div className="text-4xl mb-4">💰</div>
                            <h3 className="font-bold text-lg mb-2">Best Prices</h3>
                            <p className="text-gray-600">Competitive pricing with amazing discounts</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="text-center">
                            <div className="text-4xl mb-4">🔒</div>
                            <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
                            <p className="text-gray-600">100% secure transactions and data protection</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==========================================
          FEATURED PRODUCTS SECTION
          ========================================== */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Section title */}
                    <h2 className="text-4xl font-bold text-center mb-12">
                        Featured Products
                    </h2>

                    {/* Loading state */}
                    {loading && (
                        <div className="text-center py-12">
                            <p className="text-gray-600">Loading products...</p>
                        </div>
                    )}

                    {/* Error state */}
                    {error && (
                        <div className="text-center py-12">
                            <p className="text-red-500">{error}</p>
                        </div>
                    )}

                    {/* Products grid - displays products in responsive grid */}
                    {!loading && !error && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.length > 0 ? (
                                products.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={handleAddToCart}
                                        onToggleWishlist={handleToggleWishlist}
                                        isInWishlist={wishlistItems.includes(product.id)}
                                    />
                                ))
                            ) : (
                                <div className="col-span-full text-center py-12">
                                    <p className="text-gray-600">No featured products available</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* View All Products Button */}
                    <div className="text-center mt-12">
                        <Link
                            to="/products"
                            className="inline-block bg-indigo-600 text-white font-bold py-3 px-10 rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            View All Products →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ==========================================
          PROMOTIONAL BANNER
          ========================================== */}
            <section className="bg-gradient-to-r from-orange-400 to-red-500 text-white py-12 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-4">
                        Special Offer This Week!
                    </h2>
                    <p className="text-lg mb-6">
                        Get up to 40% discount on selected items
                    </p>
                    <Link
                        to="/products"
                        className="inline-block bg-white text-orange-500 font-bold py-3 px-10 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        Shop Deals Now
                    </Link>
                </div>
            </section>

            {/* ==========================================
          NEWSLETTER SECTION
          ========================================== */}
            <section className="bg-gray-800 text-white py-12 px-4">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Subscribe to Our Newsletter
                    </h2>
                    <p className="text-gray-300 mb-6">
                        Get exclusive deals and updates delivered to your inbox
                    </p>

                    {/* Newsletter form */}
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                        />
                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
