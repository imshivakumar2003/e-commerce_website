import express from 'express';
import asyncHandler from 'express-async-handler';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

async function getUserCart(userId) {
  let cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart.populate('items.product');
}

router.get('/', protect, asyncHandler(async (req, res) => {
  res.json(await getUserCart(req.user._id));
}));

router.post('/items', protect, asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.countInStock < quantity) {
    res.status(400);
    throw new Error('Requested quantity is unavailable');
  }

  const cart = await Cart.findOne({ user: req.user._id }) || new Cart({ user: req.user._id, items: [] });
  const item = cart.items.find((entry) => entry.product.toString() === productId);

  if (item) item.quantity = Math.min(product.countInStock, item.quantity + Number(quantity));
  else cart.items.push({ product: productId, quantity: Number(quantity) });

  await cart.save();
  res.status(201).json(await getUserCart(req.user._id));
}));

router.put('/items/:productId', protect, asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const item = cart.items.find((entry) => entry.product.toString() === req.params.productId);
  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.quantity = Number(req.body.quantity);
  if (item.quantity < 1) cart.items.pull(item);
  await cart.save();
  res.json(await getUserCart(req.user._id));
}));

router.delete('/items/:productId', protect, asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.json(await getUserCart(req.user._id));

  cart.items = cart.items.filter((entry) => entry.product.toString() !== req.params.productId);
  await cart.save();
  res.json(await getUserCart(req.user._id));
}));

router.delete('/', protect, asyncHandler(async (req, res) => {
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] }, { upsert: true });
  res.json(await getUserCart(req.user._id));
}));

export default router;
