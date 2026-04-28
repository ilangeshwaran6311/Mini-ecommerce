# ShopHub - Mini E-Commerce App 🛍️

A complete, beginner-friendly e-commerce application built with modern web technologies. Perfect for learning React, Firebase, and Tailwind CSS!

## 📋 Features

- ✅ **Google OAuth Login** - Secure authentication via Firebase
- ✅ **Product Browsing** - Browse products with search and category filters
- ✅ **Shopping Cart** - Add/remove items with quantity management
- ✅ **Mock Payment Gateway** - Supports Credit Card, UPI, and Cash on Delivery
  - Test Card Success: `4111111111111111`
  - Test Card Decline: `4000000000000002`
- ✅ **Order Tracking** - View order history from Firestore
- ✅ **Wishlist** - Save favorite products for later
- ✅ **Admin Dashboard** - Add, edit, and delete products
- ✅ **Indian Rupee (₹) Support** - All prices in INR with 18% GST breakdown
- ✅ **Mobile Responsive** - Works perfectly on all devices
- ✅ **Vercel Ready** - One-click deployment

## 🛠️ Tech Stack

```
Frontend:
- React 18
- Vite (Lightning fast build tool)
- Tailwind CSS (Utility-first CSS)
- React Router v6 (Client-side routing)
- React Icons (Beautiful icons)
- React Toastify (Toast notifications)

Backend & Database:
- Firebase Authentication (Google OAuth)
- Firestore (NoSQL database)
- Firebase Storage (Image hosting)

Deployment:
- Vercel (Free hosting)
```

## 📦 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx                  # Navigation bar
│   ├── ProductCard.jsx             # Product card component
│   ├── MockPaymentForm.jsx         # Payment form with test cards
│   └── ProtectedRoute.jsx          # Route protection
├── context/
│   ├── AuthContext.jsx             # Global auth state
│   └── CartContext.jsx             # Global cart state
├── firebase/
│   ├── config.js                   # Firebase configuration
│   ├── auth.js                     # Auth functions
│   └── firestore.js                # Database functions
├── pages/
│   ├── Home.jsx                    # Landing page
│   ├── Products.jsx                # Products listing
│   ├── ProductDetail.jsx           # Product detail view
│   ├── Cart.jsx                    # Shopping cart
│   ├── Checkout.jsx                # Checkout page
│   ├── OrderSuccess.jsx            # Order confirmation
│   ├── Orders.jsx                  # Order history
│   ├── Wishlist.jsx                # Wishlist
│   ├── Admin.jsx                   # Admin dashboard
│   └── Login.jsx                   # Login page
├── hooks/
│   ├── useAuth.js                  # Custom auth hook
│   └── useCart.js                  # Custom cart hook
├── utils/
│   ├── priceFormatter.js           # Price formatting & GST
│   └── helpers.js                  # Utility functions
├── App.jsx                         # Main app component
├── main.jsx                        # Entry point
└── index.css                       # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager
- Firebase project (free tier)

### Step 1: Project Setup

```bash
# Clone or create new Vite React project
npm create vite@latest shophub -- --template react
cd shophub

# Install dependencies
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install additional packages
npm install react-router-dom firebase react-icons react-toastify react-loading-skeleton

# Create folder structure
mkdir -p src/{components,context,firebase,pages,hooks,utils}
```

### Step 2: Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firebase Authentication (Google provider)
4. Create a Firestore database
5. Set up Firebase Storage
6. Go to Project Settings → Web App
7. Copy the Firebase config

### Step 3: Environment Variables

Create `.env.local` in your project root:

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID
VITE_ADMIN_UID=your_admin_email@example.com
```

### Step 4: Firestore Collections Setup

Create these collections in Firestore:

#### `products` collection:
```javascript
{
  name: "Product Name",
  description: "Product description",
  price: 999,
  originalPrice: 1299,
  category: "electronics",
  images: ["url1", "url2"],
  stock: 50,
  rating: 4.5,
  featured: true
}
```

#### `orders` collection:
```javascript
{
  userId: "user_id",
  items: [{id, name, price, quantity}],
  total: 1999,
  subtotal: 1800,
  gst: 199,
  status: "confirmed",
  paymentMethod: "card|upi|cod",
  txnId: "TXN_ID",
  billingInfo: {address, city, state, pincode},
  createdAt: Timestamp
}
```

#### `wishlists` collection:
```javascript
{
  userId: "user_id",
  productIds: ["product_id_1", "product_id_2"]
}
```

## 💻 Development

### Start Development Server

```bash
npm run dev
```

Opens on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output in `dist/` folder

### Preview Production Build

```bash
npm run preview
```

## 💳 Test Payment Cards

Use these test cards in the payment form:

| Card Number | Status | Use |
|-------------|--------|-----|
| 4111 1111 1111 1111 | ✅ Success | Testing successful payments |
| 4000 0000 0000 0002 | ❌ Decline | Testing failed payments |

### Test UPI
Any format like: `name@bankname` (e.g., `john@okhdfcbank`)

### Test COD
Always succeeds - Pay on delivery

## 📚 How Each Part Works

### 1. Authentication Flow

```
User clicks "Login with Google"
    ↓
Firebase Google Auth popup
    ↓
User logs in
    ↓
Auth context updates
    ↓
User profile saved to Firestore
```

### 2. Shopping Flow

```
Browse Products → Add to Cart → Checkout → Payment → Order Confirmation
```

### 3. Payment Simulation

```
User enters card/UPI/COD
    ↓
Form validates
    ↓
2-second processing spinner
    ↓
Random success/fail (except test cards)
    ↓
Order saved to Firestore if successful
    ↓
Show success page with fake TXN ID
```

### 4. GST Calculation

All prices include 18% GST (Goods and Services Tax):

```
Subtotal = Sum of (price × quantity)
GST = Subtotal × 0.18
Total = Subtotal + GST
```

## 🔐 Security Features

- ✅ Protected routes - Only logged-in users can checkout
- ✅ Firebase authentication - Secure Google OAuth
- ✅ Firestore rules - Database access control
- ✅ Environment variables - Never expose API keys

## 📱 Mobile Responsive

The app is fully responsive:
- 📱 Mobile (< 640px)
- 📱 Tablet (640px - 1024px)
- 🖥️ Desktop (> 1024px)

## 🌐 Deployment to Vercel

### Quick Deploy

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables
5. Click Deploy!

### Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

### Environment Variables on Vercel

1. Go to Project Settings → Environment Variables
2. Add all variables from `.env.local`
3. Redeploy

## 🧪 Testing

### Test User Flow

1. **Sign up** with Google account
2. **Browse** products on Home page
3. **Search** products on Products page
4. **Add** products to cart
5. **Go to checkout** and fill billing info
6. **Use test card** 4111 1111 1111 1111
7. **Verify** order appears in Orders page
8. **Add** products to wishlist
9. **View** wishlist

### Admin Panel

1. Sign in with admin account
2. Go to `/admin`
3. Add/Edit/Delete products

## 🐛 Common Issues & Solutions

### Firebase not working?
- Check Firebase config in `firebase/config.js`
- Verify `.env.local` variables are correct
- Check Firestore rules allow read/write

### Authentication failing?
- Enable Google provider in Firebase Console
- Check correct domain in Firebase settings
- Clear browser cookies and try again

### Cart not persisting?
- Check localStorage in browser DevTools
- Clear cache and reload
- Verify CartContext is wrapping app

### Styles not showing?
- Run `npm install -D tailwindcss`
- Restart dev server
- Clear cache

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [Firebase Docs](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

## 💡 Tips for Beginners

1. **Start Simple** - Understand each component before customizing
2. **Use Console** - Check browser console for errors
3. **Read Comments** - Every line has comments explaining it
4. **Experiment** - Change prices, colors, text to learn
5. **Firebase Rules** - Learn about Firestore security rules
6. **Mobile First** - Test on mobile while developing

## 🎯 Next Steps to Enhance

- Add real payment gateway (Razorpay, Stripe)
- Add product reviews and ratings
- Implement email notifications
- Add inventory management
- Create user profile page
- Add promo code functionality
- Implement analytics
- Add customer support chat

## 📝 Notes

- This is a **demo payment system** - No real money transfers
- All data is stored in **Firestore** - Access via Firebase Console
- Images should be hosted in **Firebase Storage** or use external URLs
- GST is set to 18% for India - Modify as needed

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork and submit pull requests for improvements!

## ❓ FAQ

**Q: Can I use this for real payments?**
A: No, this uses mock payments. For real payments, integrate Razorpay or Stripe.

**Q: How do I change the currency?**
A: Modify `priceFormatter.js` to change currency locale and symbol.

**Q: Can I sell physical or digital products?**
A: Yes! This template works for both. Adjust the order processing flow as needed.

**Q: How many products can I store?**
A: Firestore free tier supports unlimited documents. You only pay for reads/writes.

**Q: Can I host on other platforms?**
A: Yes! Works on Netlify, GitHub Pages, Render, etc.

---

## 🎓 Happy Learning! 

This app demonstrates real-world React patterns. Study each component to improve your skills!

For questions or issues, check the code comments - they explain everything! 

**Happy Coding! 🚀**
