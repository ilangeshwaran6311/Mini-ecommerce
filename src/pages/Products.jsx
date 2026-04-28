// Products page - displays all products with search and category filter
// Users can browse, search, and filter products by category

import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';
import { getProducts, searchProducts, addToWishlist, removeFromWishlist, getUserWishlist } from '../firebase/firestore';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

const Products = () => {
    // State for all products
    const [allProducts, setAllProducts] = useState([]);

    // State for filtered/displayed products
    const [filteredProducts, setFilteredProducts] = useState([]);

    // Search term input
    const [searchTerm, setSearchTerm] = useState('');

    // Selected category filter
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Price range filter
    const [priceRange, setPriceRange] = useState(10000);

    // In stock only filter
    const [inStockOnly, setInStockOnly] = useState(false);

    // Loading state
    const [loading, setLoading] = useState(true);

    // Error state
    const [error, setError] = useState(null);

    // Wishlist state
    const [wishlistItems, setWishlistItems] = useState([]);

    // Get cart functions
    const { addToCart } = useCart();

    // Get auth
    const { user } = useAuth();

    // Available categories - in real app, you'd fetch this from Firestore
    const categories = [
        { id: 'all', name: 'All Products' },
        { id: 'electronics', name: 'Electronics' },
        { id: 'fashion', name: 'Fashion' },
        { id: 'home', name: 'Home & Kitchen' },
        { id: 'sports', name: 'Sports' },
        { id: 'books', name: 'Books' },
    ];

    // Fetch all products on component mount
    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                const products = await getProducts();
                setAllProducts(products);
                setFilteredProducts(products);
            } catch (err) {
                console.error('Error loading products:', err);
                setError('Failed to load products');
                toast.error('Failed to load products');
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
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

    // ==========================================
    // HANDLE SEARCH
    // ==========================================
    const handleSearch = async (e) => {
        const term = e.target.value;
        setSearchTerm(term);

        if (term.trim() === '') {
            // If search is empty, show all products
            applyFilters(allProducts, selectedCategory, priceRange, inStockOnly);
        } else {
            try {
                // Search products from Firestore
                const results = await searchProducts(term);
                // Apply category filter to search results
                applyFilters(results, selectedCategory, priceRange, inStockOnly);
            } catch (error) {
                console.error('Search error:', error);
                toast.error('Search failed');
            }
        }
    };

    // ==========================================
    // HANDLE CATEGORY FILTER
    // ==========================================
    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
        // Get base products (from search results or all products)
        const baseProducts = searchTerm.trim() !== '' ? filteredProducts : allProducts;
        applyFilters(baseProducts, categoryId, priceRange, inStockOnly);
    };

    // ==========================================
    // HANDLE PRICE RANGE CHANGE
    // ==========================================
    const handlePriceChange = (e) => {
        const price = parseInt(e.target.value);
        setPriceRange(price);
        // Reapply filters with new price
        const baseProducts = searchTerm.trim() !== '' ? filteredProducts : allProducts;
        applyFilters(baseProducts, selectedCategory, price, inStockOnly);
    };

    // ==========================================
    // HANDLE IN STOCK FILTER
    // ==========================================
    const handleInStockToggle = (e) => {
        const checked = e.target.checked;
        setInStockOnly(checked);
        // Reapply filters with new stock setting
        const baseProducts = searchTerm.trim() !== '' ? filteredProducts : allProducts;
        applyFilters(baseProducts, selectedCategory, priceRange, checked);
    };

    // ==========================================
    // APPLY FILTERS
    // ==========================================
    const applyFilters = (products, categoryId, price, inStock) => {
        let result = [...products];

        // Filter by category if not "all"
        if (categoryId !== 'all') {
            result = result.filter((product) =>
                product.category?.toLowerCase() === categoryId
            );
        }

        // Filter by price range
        result = result.filter((product) => product.price <= price);

        // Filter by stock status if checked
        if (inStock) {
            result = result.filter((product) => product.stock > 0);
        }

        setFilteredProducts(result);
    };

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
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* ==========================================
            PAGE TITLE
            ========================================== */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        All Products
                    </h1>
                    <p className="text-gray-600">
                        Showing {filteredProducts.length} products
                    </p>
                </div>

                {/* ==========================================
            FILTERS AND SEARCH SECTION
            ========================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                    {/* Left sidebar - Filters */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow p-6 sticky top-4">
                            {/* Category filter title */}
                            <h2 className="text-lg font-bold text-gray-800 mb-4">
                                Categories
                            </h2>

                            {/* Category filter buttons */}
                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => handleCategoryChange(category.id)}
                                        className={`
                      w-full text-left px-4 py-2 rounded-lg transition-colors
                      ${selectedCategory === category.id
                                                ? 'bg-indigo-600 text-white font-semibold'
                                                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                            }
                    `}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>

                            {/* Price range filter (placeholder) */}
                            <div className="mt-8 pt-8 border-t border-gray-200">
                                <h3 className="font-bold text-gray-800 mb-4">Price Range</h3>
                                <input
                                    type="range"
                                    min="0"
                                    max="50000"
                                    value={priceRange}
                                    onChange={handlePriceChange}
                                    className="w-full accent-indigo-600"
                                />
                                <p className="text-sm text-gray-600 mt-2">₹ 0 - ₹ {priceRange.toLocaleString('en-IN')}</p>
                            </div>

                            {/* In stock filter (placeholder) */}
                            <div className="mt-8 pt-8 border-t border-gray-200">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={inStockOnly}
                                        onChange={handleInStockToggle}
                                        className="accent-indigo-600"
                                    />
                                    <span className="text-gray-800 font-medium">In Stock Only</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Products */}
                    <div className="lg:col-span-3">
                        {/* ==========================================
                SEARCH BAR
                ========================================== */}
                        <div className="mb-6 flex items-center gap-2 bg-white rounded-lg shadow p-4">
                            <FaSearch className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={handleSearch}
                                className="flex-1 outline-none text-gray-800"
                            />
                        </div>

                        {/* ==========================================
                LOADING STATE
                ========================================== */}
                        {loading && (
                            <div className="text-center py-12">
                                <p className="text-gray-600">Loading products...</p>
                            </div>
                        )}

                        {/* ==========================================
                ERROR STATE
                ========================================== */}
                        {error && (
                            <div className="text-center py-12">
                                <p className="text-red-500">{error}</p>
                            </div>
                        )}

                        {/* ==========================================
                PRODUCTS GRID
                ========================================== */}
                        {!loading && !error && (
                            <>
                                {filteredProducts.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {filteredProducts.map((product) => (
                                            <ProductCard
                                                key={product.id}
                                                product={product}
                                                onAddToCart={handleAddToCart}
                                                onToggleWishlist={handleToggleWishlist}
                                                isInWishlist={wishlistItems.includes(product.id)}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 bg-white rounded-lg">
                                        <p className="text-gray-600 text-lg">
                                            {searchTerm
                                                ? `No products found for "${searchTerm}"`
                                                : 'No products found in this category'}
                                        </p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
