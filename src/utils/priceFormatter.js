// Utility functions for price formatting and calculations
// All prices are in Indian Rupees (₹)

// ==========================================
// FORMAT PRICE TO INDIAN RUPEE
// ==========================================
// Converts a number to Indian Rupee format
// Example: 1000 -> "₹ 1,000.00"

export const formatPrice = (price) => {
    // Ensure price is a number
    const numPrice = parseFloat(price);

    // Use Indian locale for number formatting
    // Intl.NumberFormat handles the commas correctly for Indian system
    // (1000 -> 1,000 not 1.000)
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(numPrice);
};

// ==========================================
// CALCULATE GST (18%)
// ==========================================
// GST (Goods and Services Tax) is 18% in India

export const calculateGST = (price) => {
    // GST rate in India
    const GST_RATE = 0.18;

    // Calculate 18% of price
    const gstAmount = parseFloat(price) * GST_RATE;

    // Return rounded to 2 decimal places
    return Math.round(gstAmount * 100) / 100;
};

// ==========================================
// CALCULATE TOTAL WITH GST
// ==========================================
// Returns original price + 18% GST

export const calculateTotalWithGST = (price) => {
    const gst = calculateGST(price);
    const total = parseFloat(price) + gst;
    return {
        price: parseFloat(price),
        gst: gst,
        total: Math.round(total * 100) / 100,
    };
};

// ==========================================
// CALCULATE CART TOTAL
// ==========================================
// Takes array of items and calculates total with GST

export const calculateCartTotal = (items) => {
    // First, calculate subtotal (sum of all item prices)
    const subtotal = items.reduce((sum, item) => {
        // price * quantity for each item
        return sum + (parseFloat(item.price) * item.quantity);
    }, 0);

    // Then add GST
    const gst = calculateGST(subtotal);

    const total = subtotal + gst;

    return {
        subtotal: Math.round(subtotal * 100) / 100,
        gst: Math.round(gst * 100) / 100,
        total: Math.round(total * 100) / 100,
    };
};

// ==========================================
// DISCOUNT CALCULATOR
// ==========================================
// Applies discount percentage to price

export const applyDiscount = (price, discountPercent) => {
    // Calculate discount amount
    const discountAmount = parseFloat(price) * (discountPercent / 100);

    // Subtract from original price
    const discountedPrice = parseFloat(price) - discountAmount;

    return Math.round(discountedPrice * 100) / 100;
};

// ==========================================
// VALIDATE PRICE
// ==========================================
// Check if a price is valid (positive number)

export const isValidPrice = (price) => {
    const numPrice = parseFloat(price);
    return !isNaN(numPrice) && numPrice > 0;
};
