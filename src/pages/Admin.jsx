// Admin Dashboard Page
// Allows admin users to add, edit, and delete products
// Also shows product management features

import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaImage } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import { formatPrice } from '../utils/priceFormatter';

const Admin = () => {
    // Get user to verify admin role
    const { user } = useAuth();

    // State for products list
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // State for modal (add/edit product)
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: 'electronics',
        stock: '',
        rating: '4',
        featured: false,
        images: [],
    });

    // Load products on mount
    useEffect(() => {
        loadProducts();
    }, []);

    // ==========================================
    // LOAD PRODUCTS FROM FIRESTORE
    // ==========================================
    const loadProducts = async () => {
        try {
            setLoading(true);
            const productsData = await getProducts();
            setProducts(productsData);
        } catch (error) {
            console.error('Error loading products:', error);
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // HANDLE FORM INPUT CHANGE
    // ==========================================
    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    // ==========================================
    // HANDLE ADD NEW PRODUCT
    // ==========================================
    const handleAddProduct = () => {
        setEditingProduct(null);
        setFormData({
            name: '',
            description: '',
            price: '',
            category: 'electronics',
            stock: '',
            rating: '4',
            featured: false,
            images: [],
        });
        setShowModal(true);
    };

    // ==========================================
    // HANDLE EDIT PRODUCT
    // ==========================================
    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            stock: product.stock,
            rating: product.rating,
            featured: product.featured || false,
            images: product.images || [],
        });
        setShowModal(true);
    };

    // ==========================================
    // HANDLE SAVE PRODUCT (add or update)
    // ==========================================
    const handleSaveProduct = async () => {
        // Validate form
        if (!formData.name || !formData.description || !formData.price || !formData.stock) {
            toast.error('Please fill all required fields');
            return;
        }

        try {
            if (editingProduct) {
                // Update existing product
                await updateProduct(editingProduct.id, {
                    ...formData,
                    price: parseFloat(formData.price),
                    stock: parseInt(formData.stock),
                    rating: parseFloat(formData.rating),
                });
                toast.success('Product updated successfully');
            } else {
                // Add new product
                await addProduct({
                    ...formData,
                    price: parseFloat(formData.price),
                    stock: parseInt(formData.stock),
                    rating: parseFloat(formData.rating),
                });
                toast.success('Product added successfully');
            }

            // Refresh products list
            loadProducts();
            setShowModal(false);
        } catch (error) {
            console.error('Error saving product:', error);
            toast.error('Failed to save product');
        }
    };

    // ==========================================
    // HANDLE DELETE PRODUCT
    // ==========================================
    const handleDeleteProduct = async (productId) => {
        if (!window.confirm('Are you sure you want to delete this product?')) {
            return;
        }

        try {
            await deleteProduct(productId);
            toast.success('Product deleted successfully');
            loadProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            toast.error('Failed to delete product');
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading admin dashboard...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* ==========================================
            PAGE HEADER
            ========================================== */}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800">
                        Admin Dashboard
                    </h1>
                    <button
                        onClick={handleAddProduct}
                        className="flex items-center gap-2 bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700"
                    >
                        <FaPlus />
                        Add New Product
                    </button>
                </div>

                {/* ==========================================
            PRODUCTS TABLE
            ========================================== */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    {products.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-gray-600 text-lg">No products yet</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                {/* Table header */}
                                <thead className="bg-gray-100 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                                            Product Name
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                                            Category
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                                            Price
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                                            Stock
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                                            Rating
                                        </th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-800">
                                            Featured
                                        </th>
                                        <th className="px-6 py-3 text-center text-sm font-semibold text-gray-800">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                {/* Table body */}
                                <tbody className="divide-y divide-gray-200">
                                    {products.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm text-gray-800 font-semibold">
                                                <div className="line-clamp-1">{product.name}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 capitalize">
                                                {product.category}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-800 font-semibold">
                                                {formatPrice(product.price)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {product.stock} units
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {product.rating}/5 ⭐
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${product.featured
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-gray-100 text-gray-800'
                                                        }`}
                                                >
                                                    {product.featured ? '✓ Yes' : 'No'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center text-sm space-x-2">
                                                {/* Edit button */}
                                                <button
                                                    onClick={() => handleEditProduct(product)}
                                                    className="inline-block bg-blue-100 text-blue-600 hover:bg-blue-200 p-2 rounded-lg transition-colors"
                                                >
                                                    <FaEdit size={16} />
                                                </button>

                                                {/* Delete button */}
                                                <button
                                                    onClick={() => handleDeleteProduct(product.id)}
                                                    className="inline-block bg-red-100 text-red-600 hover:bg-red-200 p-2 rounded-lg transition-colors"
                                                >
                                                    <FaTrash size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* ==========================================
            MODAL FOR ADD/EDIT PRODUCT
            ========================================== */}
                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl w-full max-h-screen overflow-y-auto">
                            {/* Modal title */}
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                                {editingProduct ? 'Edit Product' : 'Add New Product'}
                            </h2>

                            {/* Form fields */}
                            <div className="space-y-4 mb-6">
                                {/* Product name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Product Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleFormChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Description *
                                    </label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleFormChange}
                                        rows="3"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                    />
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Price (₹) *
                                    </label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleFormChange}
                                        step="0.01"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                    />
                                </div>

                                {/* Category, Stock, Rating grid */}
                                <div className="grid grid-cols-3 gap-4">
                                    {/* Category */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                                            Category
                                        </label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleFormChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                        >
                                            <option value="electronics">Electronics</option>
                                            <option value="fashion">Fashion</option>
                                            <option value="home">Home & Kitchen</option>
                                            <option value="sports">Sports</option>
                                            <option value="books">Books</option>
                                        </select>
                                    </div>

                                    {/* Stock */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                                            Stock *
                                        </label>
                                        <input
                                            type="number"
                                            name="stock"
                                            value={formData.stock}
                                            onChange={handleFormChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                        />
                                    </div>

                                    {/* Rating */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-800 mb-2">
                                            Rating
                                        </label>
                                        <input
                                            type="number"
                                            name="rating"
                                            value={formData.rating}
                                            onChange={handleFormChange}
                                            step="0.1"
                                            min="0"
                                            max="5"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                        />
                                    </div>
                                </div>

                                {/* Featured checkbox */}
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="featured"
                                        checked={formData.featured}
                                        onChange={handleFormChange}
                                        className="w-4 h-4 accent-indigo-600 rounded"
                                    />
                                    <span className="font-semibold text-gray-800">
                                        Mark as Featured Product
                                    </span>
                                </label>

                                {/* Product Image URL */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Product Image URL
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="https://example.com/image.jpg"
                                        value={formData.images?.[0] || ''}
                                        onChange={(e) => setFormData(prev => ({
                                            ...prev,
                                            images: [e.target.value]
                                        }))}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                                    />
                                    <p className="text-xs text-gray-600 mt-1">
                                        Enter the direct URL to your product image (JPG, PNG, WebP, etc.)
                                    </p>
                                    {formData.images?.[0] && (
                                        <div className="mt-3">
                                            <p className="text-xs text-gray-600 mb-2">Image Preview:</p>
                                            <img
                                                src={formData.images[0]}
                                                alt="Preview"
                                                className="w-32 h-32 object-cover rounded-lg border border-gray-300"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Modal buttons */}
                            <div className="flex gap-4 justify-end">
                                {/* Cancel button */}
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300"
                                >
                                    Cancel
                                </button>

                                {/* Save button */}
                                <button
                                    onClick={handleSaveProduct}
                                    className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700"
                                >
                                    {editingProduct ? 'Update' : 'Add'} Product
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin;
