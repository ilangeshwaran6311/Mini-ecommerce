# 🚀 ShopHub - Complete Setup Guide for Beginners

This guide walks you through setting up the complete e-commerce app from scratch.

## 📋 What You'll Build

A fully functional e-commerce app with:
- User authentication (Google login)
- Product browsing and search
- Shopping cart
- Mock payment processing
- Order tracking
- Wishlist
- Admin dashboard

## 💻 Prerequisites

Before starting, make sure you have:
- Node.js 16 or higher ([Download](https://nodejs.org))
- A Google account (for Firebase and testing)
- A code editor (VS Code recommended)
- Basic knowledge of React and JavaScript

## 🎯 Step-by-Step Setup

### PHASE 1: Create Vite Project

```bash
# Step 1: Create new Vite React project
npm create vite@latest shophub -- --template react

# Step 2: Navigate to project
cd shophub

# Step 3: Install dependencies
npm install

# Step 4: Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**What happened?**
- Created a new React project using Vite (super fast build tool)
- Installed Tailwind CSS for styling

### PHASE 2: Install Required Packages

```bash
# Install routing library
npm install react-router-dom

# Install Firebase for backend
npm install firebase

# Install UI icons
npm install react-icons

# Install notifications
npm install react-toastify

# Install loading skeletons (optional)
npm install react-loading-skeleton
```

**What each package does?**
- `react-router-dom` - Navigate between pages
- `firebase` - Backend services (auth, database, storage)
- `react-icons` - Beautiful icons for UI
- `react-toastify` - Show success/error messages
- `react-loading-skeleton` - Pretty loading states

### PHASE 3: Create Folder Structure

```bash
# Create component folders
mkdir -p src/components
mkdir -p src/context
mkdir -p src/firebase
mkdir -p src/pages
mkdir -p src/hooks
mkdir -p src/utils
```

**Folder purposes:**
- `components/` - Reusable UI components
- `context/` - Global state (auth, cart)
- `firebase/` - Firebase setup and functions
- `pages/` - Full page components (Home, Products, etc.)
- `hooks/` - Custom React hooks
- `utils/` - Helper functions (price formatting, etc.)

### PHASE 4: Set Up Firebase

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add Project"
   - Enter project name (e.g., "shophub")
   - Click Create Project

2. **Enable Google Authentication**
   - Go to Authentication section
   - Click "Get Started"
   - Select "Google" provider
   - Enable it
   - Add your email as test user

3. **Create Firestore Database**
   - Go to Firestore Database
   - Click "Create database"
   - Select "Start in test mode" (for development)
   - Choose your region

4. **Set Up Firebase Storage**
   - Go to Storage
   - Click "Get Started"
   - Use default settings

5. **Get Firebase Config**
   - Go to Project Settings (gear icon)
   - Click "Web" app icon
   - Copy the Firebase config object

### PHASE 5: Configure Environment Variables

1. Create `.env.local` file in project root
2. Add your Firebase keys:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**IMPORTANT:** Never commit `.env.local` to Git!

### PHASE 6: Create Firestore Collections

Go to Firestore and create these collections:

**1. `products` collection:**
```javascript
{
  name: "iPhone 15",
  description: "Latest iPhone with A17 Pro chip",
  price: 79999,
  category: "electronics",
  images: ["image_url"],
  stock: 50,
  rating: 4.5,
  featured: true
}
```

**2. `orders` collection:**
(Created automatically when user places order)

**3. `wishlists` collection:**
(Created automatically when user adds to wishlist)

**4. `users` collection:**
(Created automatically on login)

### PHASE 7: Update Configuration Files

**tailwind.config.js:**
```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B',
        secondary: '#4ECDC4',
      }
    },
  },
};
```

**vite.config.js:**
```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 }
});
```

### PHASE 8: Run the App

```bash
npm run dev
```

Your app opens at `http://localhost:3000`

## 📁 File Creation Order

Create files in this order:

### Core Setup (must create first)
1. ✅ `firebase/config.js` - Firebase configuration
2. ✅ `firebase/auth.js` - Login/logout functions
3. ✅ `firebase/firestore.js` - Database functions
4. ✅ `utils/priceFormatter.js` - Price formatting

### Context & Hooks (global state)
5. ✅ `context/AuthContext.jsx` - User login state
6. ✅ `context/CartContext.jsx` - Shopping cart state
7. ✅ `hooks/useAuth.js` - Auth hook
8. ✅ `hooks/useCart.js` - Cart hook

### Components (reusable pieces)
9. ✅ `components/Navbar.jsx` - Top navigation
10. ✅ `components/ProductCard.jsx` - Product display
11. ✅ `components/MockPaymentForm.jsx` - Payment form
12. ✅ `components/ProtectedRoute.jsx` - Route protection

### Pages (full page components)
13. ✅ `pages/Login.jsx` - Google login
14. ✅ `pages/Home.jsx` - Landing page
15. ✅ `pages/Products.jsx` - Product listing
16. ✅ `pages/ProductDetail.jsx` - Product detail
17. ✅ `pages/Cart.jsx` - Shopping cart
18. ✅ `pages/Checkout.jsx` - Payment checkout
19. ✅ `pages/OrderSuccess.jsx` - Order confirmation
20. ✅ `pages/Orders.jsx` - Order history
21. ✅ `pages/Wishlist.jsx` - Saved items
22. ✅ `pages/Admin.jsx` - Admin dashboard

### Main App Files
23. ✅ `App.jsx` - Main routing
24. ✅ `main.jsx` - Entry point
25. ✅ `index.css` - Tailwind setup

## 🧪 Testing the App

### Test User Flow

1. **Login Test:**
   - Click Login button
   - Sign in with Google
   - Check if you're redirected to home

2. **Browse Products:**
   - Go to Products page
   - Search for a product
   - Filter by category
   - Click on a product to see details

3. **Shopping Test:**
   - Add products to cart
   - Go to cart page
   - Change quantities
   - View total with GST

4. **Payment Test:**
   - Click Checkout
   - Fill billing info
   - Try test card: `4111111111111111`
   - Payment should succeed

5. **Order Test:**
   - Check Orders page
   - Verify order shows correct info
   - Check order status

### Test Admin

1. Update your email in `VITE_ADMIN_EMAIL`
2. Go to `/admin` page
3. Add/Edit/Delete products

## 🐛 Troubleshooting

### "Firebase config is not defined"
**Solution:** Check `.env.local` has correct values

### "Login button not working"
**Solution:** 
- Verify Google provider enabled in Firebase
- Check domain in Firebase OAuth settings
- Clear browser cookies

### "Products not showing"
**Solution:**
- Go to Firestore console
- Verify `products` collection exists
- Check collection has documents

### "Cart not saving"
**Solution:**
- Check localStorage in DevTools
- Verify CartContext wraps App

### "Tailwind styles not working"
**Solution:**
- Restart dev server: `npm run dev`
- Check `tailwind.config.js` has correct paths
- Verify `index.css` imports Tailwind

## 📦 Deployment to Vercel

### Quick Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Set Environment Variables on Vercel

1. Go to project settings
2. Add all `.env.local` variables
3. Redeploy

## 🎓 Learning Tips

1. **Read Comments** - Every line of code has comments
2. **Understand Components** - Each component is self-contained
3. **Check Console** - Browser console shows helpful errors
4. **Firebase Rules** - Learn about Firestore security
5. **Experiment** - Change prices, colors, text to learn

## 📚 File Explanations

**firebase/config.js**
- Initializes Firebase connection
- Exports auth, db, storage instances
- No business logic here

**firebase/auth.js**
- Functions for Google login/logout
- Listens for auth state changes
- Returns user object on login

**firebase/firestore.js**
- All database operations (CRUD)
- Functions like getProducts(), createOrder()
- No UI logic here

**context/AuthContext.jsx**
- Wraps entire app
- Provides user state to all components
- Updates when login state changes

**context/CartContext.jsx**
- Manages shopping cart
- Persists cart to localStorage
- Provides cart functions to all components

**pages/Home.jsx**
- Hero banner section
- Featured products grid
- Promotional banners
- Newsletter signup

**pages/Products.jsx**
- Product grid display
- Search functionality
- Category filters
- Load products from Firestore

**pages/Checkout.jsx**
- Billing form collection
- Payment form integration
- Order creation on success
- Saves to Firestore

**pages/Admin.jsx**
- Product management
- Add/Edit/Delete products
- Product table display
- Modal for forms

## 🚀 Next Steps

After completing setup:

1. **Customize** - Change colors, text, images
2. **Add Features** - Reviews, wishlists, filters
3. **Real Payments** - Integrate Razorpay or Stripe
4. **Analytics** - Add Google Analytics
5. **SEO** - Optimize for search engines
6. **Performance** - Code splitting, lazy loading

## 📞 Getting Help

- Check code comments first
- Read error messages carefully
- Google the error message
- Check Firebase documentation
- Ask on Stack Overflow

## ✅ Checklist

Before considering setup complete:

- [ ] npm install successful
- [ ] .env.local file created with Firebase keys
- [ ] All folders created
- [ ] Firebase project created and configured
- [ ] Google authentication enabled
- [ ] Firestore collections created
- [ ] npm run dev works without errors
- [ ] Can log in with Google
- [ ] Can browse products
- [ ] Can add to cart
- [ ] Can complete checkout
- [ ] Can view orders

---

## 🎉 Congratulations!

You've set up a complete e-commerce app from scratch!

Now start customizing and learning!

Happy Coding! 🚀
