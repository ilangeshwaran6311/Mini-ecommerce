// All Firestore database functions for products, orders, users, wishlist
// Firestore is a NoSQL database (no SQL queries, collection-based)

import {
    collection,
    getDocs,
    getDoc,
    doc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    Timestamp,
    writeBatch,
} from 'firebase/firestore';
import { db } from './config';

// ==========================================
// PRODUCT FUNCTIONS
// ==========================================

// Get all products from Firestore
export const getProducts = async () => {
    try {
        // Reference to 'products' collection in Firestore
        const productsCollection = collection(db, 'products');

        // Get all documents from collection
        const snapshot = await getDocs(productsCollection);

        // Convert documents to array with id field
        // Each product will have: id, name, price, description, etc.
        const products = [];
        snapshot.forEach((doc) => {
            products.push({
                id: doc.id,        // Document ID
                ...doc.data()      // All field data (name, price, etc.)
            });
        });

        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};

// Get single product by ID
export const getProductById = async (productId) => {
    try {
        // Reference specific document
        const productDoc = doc(db, 'products', productId);

        // Get the document
        const snapshot = await getDoc(productDoc);

        // Check if document exists
        if (snapshot.exists()) {
            return {
                id: snapshot.id,
                ...snapshot.data()
            };
        } else {
            throw new Error('Product not found');
        }
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
};

// Get products by category
export const getProductsByCategory = async (category) => {
    try {
        // Create a query: find products where category field = specified category
        const q = query(
            collection(db, 'products'),
            where('category', '==', category)
        );

        // Execute the query
        const snapshot = await getDocs(q);

        // Convert to array
        const products = [];
        snapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return products;
    } catch (error) {
        console.error('Error fetching products by category:', error);
        throw error;
    }
};

// Get featured products (limited to 6)
export const getFeaturedProducts = async () => {
    try {
        // Query to get products where featured field is true, limit to 6
        const q = query(
            collection(db, 'products'),
            where('featured', '==', true),
            limit(6)
        );

        const snapshot = await getDocs(q);

        const products = [];
        snapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return products;
    } catch (error) {
        console.error('Error fetching featured products:', error);
        throw error;
    }
};

// Add new product (Admin only)
export const addProduct = async (productData) => {
    try {
        // addDoc automatically generates an ID
        // productData should contain: name, price, description, category, images[], stock, rating
        const docRef = await addDoc(collection(db, 'products'), {
            ...productData,
            createdAt: Timestamp.now(),    // Add timestamp
            updatedAt: Timestamp.now(),
        });

        return docRef.id;  // Return the new product's ID
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

// Update product (Admin only)
export const updateProduct = async (productId, updatedData) => {
    try {
        // Reference the specific product document
        const productRef = doc(db, 'products', productId);

        // Update the document
        await updateDoc(productRef, {
            ...updatedData,
            updatedAt: Timestamp.now(),    // Update the modification time
        });
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

// Delete product (Admin only)
export const deleteProduct = async (productId) => {
    try {
        // Reference the specific product document
        const productRef = doc(db, 'products', productId);

        // Delete the document
        await deleteDoc(productRef);
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};

// Search products by name
export const searchProducts = async (searchTerm) => {
    try {
        // Get all products (Firestore doesn't have full-text search in free tier)
        // So we fetch all and filter on client side
        const productsCollection = collection(db, 'products');
        const snapshot = await getDocs(productsCollection);

        const products = [];
        snapshot.forEach((doc) => {
            // Convert to lowercase for case-insensitive search
            const productName = doc.data().name.toLowerCase();
            const searchTermLower = searchTerm.toLowerCase();

            // Check if search term is in product name
            if (productName.includes(searchTermLower)) {
                products.push({
                    id: doc.id,
                    ...doc.data()
                });
            }
        });

        return products;
    } catch (error) {
        console.error('Error searching products:', error);
        throw error;
    }
};

// ==========================================
// ORDER FUNCTIONS
// ==========================================

// Create new order
export const createOrder = async (userId, orderData) => {
    try {
        // orderData should contain: items[], total, paymentMethod, txnId, status
        const docRef = await addDoc(collection(db, 'orders'), {
            userId,
            ...orderData,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
            status: 'pending',  // New orders start as pending
        });

        return docRef.id;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

// Get user's orders
export const getUserOrders = async (userId) => {
    try {
        // Query: find all orders for this specific user
        const q = query(
            collection(db, 'orders'),
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')  // Most recent first
        );

        const snapshot = await getDocs(q);

        const orders = [];
        snapshot.forEach((doc) => {
            orders.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return orders;
    } catch (error) {
        console.error('Error fetching user orders:', error);
        throw error;
    }
};

// Update order status (Admin only)
export const updateOrderStatus = async (orderId, status) => {
    try {
        const orderRef = doc(db, 'orders', orderId);
        await updateDoc(orderRef, {
            status: status,
            updatedAt: Timestamp.now(),
        });
    } catch (error) {
        console.error('Error updating order:', error);
        throw error;
    }
};

// ==========================================
// WISHLIST FUNCTIONS
// ==========================================

// Get user's wishlist
export const getUserWishlist = async (userId) => {
    try {
        const q = query(
            collection(db, 'wishlists'),
            where('userId', '==', userId)
        );

        const snapshot = await getDocs(q);

        // Should return only one document per user
        if (snapshot.empty) {
            return null;  // User has no wishlist yet
        }

        const wishlists = [];
        snapshot.forEach((doc) => {
            wishlists.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return wishlists[0];  // Return first (and only) wishlist
    } catch (error) {
        console.error('Error fetching wishlist:', error);
        throw error;
    }
};

// Add product to wishlist
export const addToWishlist = async (userId, productId) => {
    try {
        // First, check if user has a wishlist
        const existingWishlist = await getUserWishlist(userId);

        if (existingWishlist) {
            // Update existing wishlist
            const wishlistRef = doc(db, 'wishlists', existingWishlist.id);

            // Add product if not already in wishlist
            if (!existingWishlist.productIds.includes(productId)) {
                await updateDoc(wishlistRef, {
                    productIds: [...existingWishlist.productIds, productId],
                    updatedAt: Timestamp.now(),
                });
            }
        } else {
            // Create new wishlist
            await addDoc(collection(db, 'wishlists'), {
                userId,
                productIds: [productId],
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now(),
            });
        }
    } catch (error) {
        console.error('Error adding to wishlist:', error);
        throw error;
    }
};

// Remove product from wishlist
export const removeFromWishlist = async (userId, productId) => {
    try {
        const existingWishlist = await getUserWishlist(userId);

        if (existingWishlist) {
            const wishlistRef = doc(db, 'wishlists', existingWishlist.id);

            // Filter out the product
            const updatedProductIds = existingWishlist.productIds.filter(
                (id) => id !== productId
            );

            await updateDoc(wishlistRef, {
                productIds: updatedProductIds,
                updatedAt: Timestamp.now(),
            });
        }
    } catch (error) {
        console.error('Error removing from wishlist:', error);
        throw error;
    }
};

// ==========================================
// USER FUNCTIONS
// ==========================================

// Create or update user profile
export const createUserProfile = async (userId, userData) => {
    try {
        const userRef = doc(db, 'users', userId);

        await updateDoc(userRef, {
            ...userData,
            updatedAt: Timestamp.now(),
        }).catch(async (error) => {
            // If document doesn't exist, create it
            if (error.code === 'not-found') {
                await addDoc(collection(db, 'users'), {
                    uid: userId,
                    ...userData,
                    createdAt: Timestamp.now(),
                    updatedAt: Timestamp.now(),
                    role: 'user',  // Default role
                });
            }
        });
    } catch (error) {
        console.error('Error creating user profile:', error);
        throw error;
    }
};

// Get user profile
export const getUserProfile = async (userId) => {
    try {
        const userRef = doc(db, 'users', userId);
        const snapshot = await getDoc(userRef);

        if (snapshot.exists()) {
            return snapshot.data();
        } else {
            return null;
        }
    } catch (error) {
        console.error('Error fetching user profile:', error);
        throw error;
    }
};
