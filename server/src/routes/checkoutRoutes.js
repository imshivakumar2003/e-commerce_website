import express from 'express';
import asyncHandler from 'express-async-handler';
import Stripe from 'stripe';
import Order from '../models/Order.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/stripe-session', protect, asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.body.orderId, user: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('replace_me')) {
    return res.json({
      mode: 'demo',
      message: 'Stripe key not configured. Use the demo payment button or add STRIPE_SECRET_KEY.',
      orderId: order._id
    });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    customer_email: req.user.email,
    line_items: order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(item.price * 100),
        product_data: {
          name: item.name,
          images: [item.image]
        }
      }
    })),
    success_url: `${clientUrl}/checkout/success?order=${order._id}`,
    cancel_url: `${clientUrl}/cart`,
    metadata: { orderId: order._id.toString() }
  });

  order.stripeSessionId = session.id;
  await order.save();

  res.json({ url: session.url, sessionId: session.id });
}));

export default router;
