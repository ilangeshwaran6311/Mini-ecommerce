// dotenv use பண்ணி .env.local automatically read பண்ணும்
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' }); // .env.local file read பண்ணும்

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

// process.env use பண்ணி automatically keys எடுக்கும்
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};

// ... மத்தபடி same code

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const products = [
  {
    name: "iPhone 15 Pro",
    description: "Latest iPhone with A17 Pro chip, titanium design, and 48MP camera system",
    price: 129999,
    category: "electronics",
    stock: 25,
    rating: 4.8,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    ]
  },
  {
    name: "Samsung Galaxy S24",
    description: "Android flagship with 200MP camera and Galaxy AI features",
    price: 89999,
    category: "electronics",
    stock: 30,
    rating: 4.6,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500",
      "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500"
    ]
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise canceling wireless headphones",
    price: 24999,
    category: "electronics",
    stock: 50,
    rating: 4.9,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500"
    ]
  },
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with Air Max cushioning",
    price: 12999,
    category: "sports",
    stock: 100,
    rating: 4.5,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500"
    ]
  },
  {
    name: "Levi's 501 Original Jeans",
    description: "Classic straight fit jeans, timeless American style",
    price: 4999,
    category: "fashion",
    stock: 200,
    rating: 4.4,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=500",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500"
    ]
  },
  {
    name: "MacBook Air M2",
    description: "Supercharged by M2 chip, ultra-thin design, all-day battery",
    price: 114999,
    category: "electronics",
    stock: 15,
    rating: 4.9,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
      "https://images.unsplash.com/photo-1611186871525-4c0a7c06af7e?w=500"
    ]
  },
  {
    name: "Philips Air Fryer XXL",
    description: "5.5L digital air fryer with Rapid Air technology",
    price: 8999,
    category: "home",
    stock: 40,
    rating: 4.6,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500",
      "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500"
    ]
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip extra thick yoga mat with carrying strap",
    price: 1499,
    category: "sports",
    stock: 150,
    rating: 4.3,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500"
    ]
  },
  {
    name: "Boat Rockerz 255 Pro",
    description: "Wireless neckband earphones with 40hr battery",
    price: 1999,
    category: "electronics",
    stock: 200,
    rating: 4.2,
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
      "https://images.unsplash.com/photo-1491927570842-0261e477d937?w=500"
    ]
  },
  {
    name: "Fastrack Analog Watch",
    description: "Trendy analog watch for men with leather strap",
    price: 2499,
    category: "fashion",
    stock: 80,
    rating: 4.4,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
      "https://images.unsplash.com/photo-1533139502658-0198f920d8e7?w=500"
    ]
  }
];

// Seed function
const seedProducts = async () => {
  console.log('Adding products to Firestore...');
  
  for (const product of products) {
    const docRef = await addDoc(collection(db, 'products'), product);
    console.log(`✅ Added: ${product.name} (ID: ${docRef.id})`);
  }
  
  console.log('🎉 All 10 products added successfully!');
};

seedProducts();