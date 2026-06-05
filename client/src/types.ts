import type { LucideIcon } from 'lucide-react';

export type ProductCategory = 'Laptops' | 'Smartphones' | 'Audio' | 'Wearables' | 'Gaming' | 'Cameras';

export type Product = {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  rating: number;
  image: string;
  stock: number;
  badge?: string;
  description: string;
};

export type Category = {
  name: ProductCategory | 'All';
  label: string;
  icon: LucideIcon;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type UserSession = {
  name: string;
  email: string;
};

export type AdminProduct = Product;

export type DeliveryStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered';

export type AdminOrder = {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  total: number;
  status: DeliveryStatus;
  items: string[];
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  mobile?: string;
  state?: string;
  district?: string;
  taluk?: string;
  area?: string;
  pincode?: string;
  address?: string;
};

export type RegistrationPayload = {
  fullName: string;
  mobile: string;
  email: string;
  state: string;
  district: string;
  taluk: string;
  area: string;
  pincode: string;
  address: string;
};

export type PaymentStatus = 'Completed' | 'Pending' | 'Failed';

export type Payment = {
  id: string;
  orderId: string;
  date: string;
  amount: number;
  method: 'Card' | 'UPI' | 'Wallet' | 'Net Banking';
  status: PaymentStatus;
};
