import { Camera, Gamepad2, Headphones, Laptop, Layers3, Smartphone, Watch } from 'lucide-react';
import type { Category, Product } from '../types';

export const categories: Category[] = [
  { name: 'All', label: 'All Gadgets', icon: Layers3 },
  { name: 'Laptops', label: 'Laptops', icon: Laptop },
  { name: 'Smartphones', label: 'Smartphones', icon: Smartphone },
  { name: 'Audio', label: 'Audio', icon: Headphones },
  { name: 'Wearables', label: 'Wearables', icon: Watch },
  { name: 'Gaming', label: 'Gaming', icon: Gamepad2 },
  { name: 'Cameras', label: 'Cameras', icon: Camera }
];

export const products: Product[] = [
  {
    id: 'aero-wireless-headphones',
    name: 'Aero Wireless Headphones',
    price: 129,
    category: 'Audio',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    stock: 3,
    badge: 'Best Seller',
    description: 'Noise-isolating wireless headphones with crisp mids and 40-hour battery life.'
  },
  {
    id: 'pulse-smart-watch',
    name: 'Pulse Smart Watch',
    price: 199,
    category: 'Wearables',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    stock: 16,
    badge: 'New',
    description: 'Health tracking, notifications, GPS, and a bright always-on OLED display.'
  },
  {
    id: 'nova-ultrabook-14',
    name: 'Nova Ultrabook 14',
    price: 1099,
    category: 'Laptops',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=85',
    stock: 7,
    description: 'A thin performance laptop with all-day battery life and a color-rich display.'
  },
  {
    id: 'vertex-pro-phone',
    name: 'Vertex Pro Phone',
    price: 849,
    category: 'Smartphones',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',
    stock: 0,
    badge: 'Limited',
    description: 'Flagship camera system, edge-to-edge display, and fast charging in one device.'
  },
  {
    id: 'arc-mechanical-keyboard',
    name: 'Arc Mechanical Keyboard',
    price: 119,
    category: 'Gaming',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
    stock: 12,
    description: 'Compact mechanical keyboard with hot-swap switches and low-latency input.'
  },
  {
    id: 'creator-4k-webcam',
    name: 'Creator 4K Webcam',
    price: 149,
    category: 'Cameras',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=85',
    stock: 5,
    description: 'Sharp 4K video, autofocus, and low-light correction for calls and streams.'
  },
  {
    id: 'sonic-mini-speaker',
    name: 'Sonic Mini Speaker',
    price: 89,
    category: 'Audio',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
    stock: 9,
    description: 'Portable waterproof speaker with rich bass and seamless Bluetooth pairing.'
  },
  {
    id: 'stream-deck-controller',
    name: 'Stream Deck Controller',
    price: 179,
    category: 'Gaming',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=85',
    stock: 2,
    description: 'Customizable controls for creators, gamers, and productivity power users.'
  }
];
