import dotenv from 'dotenv';
import Cart from './models/Cart.js';
import Order from './models/Order.js';
import Product from './models/Product.js';
import User from './models/User.js';
import { connectDB } from './config/db.js';

dotenv.config();

const products = [
  {
    name: 'Aero Wireless Headphones',
    brand: 'Auralite',
    category: 'Audio',
    description: 'Noise-isolating wireless headphones with long battery life and crisp mids.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    price: 129,
    countInStock: 18,
    rating: 4.6,
    numReviews: 84,
    featured: true
  },
  {
    name: 'Pulse Smart Watch',
    brand: 'Northbyte',
    category: 'Wearables',
    description: 'Fitness tracking, notifications, heart-rate monitoring, and a bright OLED display.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    price: 199,
    countInStock: 12,
    rating: 4.4,
    numReviews: 59,
    featured: true
  },
  {
    name: 'Nimbus Laptop Stand',
    brand: 'Deskform',
    category: 'Office',
    description: 'Adjustable aluminum stand that improves desk ergonomics and airflow.',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80',
    price: 64,
    countInStock: 34,
    rating: 4.8,
    numReviews: 121
  },
  {
    name: 'Creator 4K Webcam',
    brand: 'FrameLab',
    category: 'Cameras',
    description: 'Sharp 4K video, autofocus, and low-light correction for calls and streaming.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=80',
    price: 149,
    countInStock: 9,
    rating: 4.5,
    numReviews: 41
  },
  {
    name: 'Volt USB-C Hub',
    brand: 'Portsmith',
    category: 'Accessories',
    description: 'Seven-port USB-C hub with HDMI, SD card reader, Ethernet, and fast charging.',
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80',
    price: 79,
    countInStock: 27,
    rating: 4.2,
    numReviews: 73
  },
  {
    name: 'Arc Mechanical Keyboard',
    brand: 'KeyForge',
    category: 'Accessories',
    description: 'Compact mechanical keyboard with hot-swappable switches and white backlight.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
    price: 119,
    countInStock: 16,
    rating: 4.7,
    numReviews: 96,
    featured: true
  }
];

async function seed() {
  await connectDB();
  await Promise.all([Cart.deleteMany(), Order.deleteMany(), Product.deleteMany(), User.deleteMany()]);

  await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin123!',
    role: 'admin'
  });

  await Product.insertMany(products);
  console.log('Seed complete');
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
