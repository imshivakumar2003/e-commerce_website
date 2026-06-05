import express from 'express';
import asyncHandler from 'express-async-handler';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
  const orders = await Order.find(filter).sort({ createdAt: -1 }).populate('user', 'name email');
  res.json(orders);
}));

router.post('/', protect, asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error('Cart is empty');
  }

  const items = cart.items.map(({ product, quantity }) => ({
    product: product._id,
    name: product.name,
    image: product.image,
    price: product.price,
    quantity
  }));

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress: req.body.shippingAddress,
    totalPrice
  });

  res.status(201).json(order);
}));

router.put('/:id/status', protect, adminOnly, asyncHandler(async (req, res) => {
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus: req.body.orderStatus, paymentStatus: req.body.paymentStatus },
    { new: true, runValidators: true }
  );

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json(order);
}));

router.post('/:id/pay', protect, asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.paymentStatus = 'paid';
  await order.save();

  await Promise.all(order.items.map((item) => (
    Product.findByIdAndUpdate(item.product, { $inc: { countInStock: -item.quantity } })
  )));
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

  res.json(order);
}));

export default router;
