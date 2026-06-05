import express from 'express';
import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/stats', protect, adminOnly, asyncHandler(async (req, res) => {
  const [products, users, orders, revenueResult, lowStock] = await Promise.all([
    Product.countDocuments(),
    User.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, revenue: { $sum: '$totalPrice' } } }]),
    Product.find({ countInStock: { $lte: 5 } }).sort({ countInStock: 1 }).limit(8)
  ]);

  res.json({
    products,
    users,
    orders,
    revenue: revenueResult[0]?.revenue || 0,
    lowStock
  });
}));

export default router;
