// Cart context to manage shopping cart state globally
// Handles adding, removing, updating quantity of items

import React, { createContext, useState, useEffect } from 'react';

// Create context object
export const CartContext = createContext();

// Provider component
export const CartProvider = ({ children }) => {
    // State to store all items in cart
    // Each item: { id, name, price, image, quantity }
    const [cartItems, setCartItems] = useState(() => {
        // Try to load cart from localStorage (persist even after refresh)
        try {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Error loading cart from localStorage:', error);
            return [];
        }
    });

    // Whenever cartItems changes, save to localStorage
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    // ==========================================
    // ADD ITEM TO CART
    // ==========================================
    const addToCart = (product) => {
        setCartItems((prevItems) => {
            // Check if product already in cart
            const existingItem = prevItems.find((item) => item.id === product.id);

            if (existingItem) {
                // If exists, increase quantity
                return prevItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // If not exists, add as new item with quantity 1
                return [
                    ...prevItems,
                    {
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.images?.[0] || '/placeholder.jpg',
                        quantity: 1,
                    },
                ];
            }
        });
    };

    // ==========================================
    // REMOVE ITEM FROM CART
    // ==========================================
    const removeFromCart = (productId) => {
        setCartItems((prevItems) =>
            // Filter out the item with matching ID
            prevItems.filter((item) => item.id !== productId)
        );
    };

    // ==========================================
    // UPDATE ITEM QUANTITY
    // ==========================================
    const updateQuantity = (productId, quantity) => {
        // Don't allow quantity less than 1
        if (quantity < 1) {
            removeFromCart(productId);
            return;
        }

        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === productId
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    // ==========================================
    // CLEAR ENTIRE CART
    // ==========================================
    const clearCart = () => {
        setCartItems([]);
    };

    // ==========================================
    // GET CART STATISTICS
    // ==========================================

    // Total number of items (sum of all quantities)
    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    // Total price before GST
    const getSubtotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    // Value object to share with all components
    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getSubtotal,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
