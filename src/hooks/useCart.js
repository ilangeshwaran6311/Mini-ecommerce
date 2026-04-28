// Custom hook to use CartContext easily
// Use this instead of useContext(CartContext)

import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const useCart = () => {
    // Get the context value
    const context = useContext(CartContext);

    // If used outside of CartProvider, show error
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }

    // Return the context value
    return context;
};
