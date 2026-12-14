import { Router } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { customer, items } = req.body;
    if (!customer?.name?.trim() || !customer?.phone?.trim() || !customer?.address?.trim()) {
      return res.status(400).json({ message: "Please provide your name, phone number and delivery address." });
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(customer.phone.trim())) {
      return res.status(400).json({ message: "Please enter a valid phone number." });
    }
    if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
      return res.status(400).json({ message: "Your cart is empty or contains too many different items." });
    }

    const cleanItems = [];
    for (const item of items) {
      if (!mongoose.isValidObjectId(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
        return res.status(400).json({ message: "One of the cart items is invalid." });
      }
      const product = await Product.findById(item.productId);
      if (!product) return res.status(400).json({ message: "A selected food item is no longer available." });
      cleanItems.push({ product: product._id, name: product.name, quantity: item.quantity, price: product.price });
    }

    const total = cleanItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim()
      },
      items: cleanItems,
      total
    });
    res.status(201).json({ success: true, message: "Your order has been received!", orderId: order._id, total });
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid order ID." });
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json({ success: true, order });
  } catch (error) { next(error); }
});

export default router;
