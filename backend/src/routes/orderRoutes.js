import { Router } from "express";
import Order from "../models/Order.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { customerName, phone, address, items } = req.body;
    if (!customerName?.trim() || !phone?.trim() || !address?.trim() || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Please provide your name, phone, address and at least one item." });
    }
    const cleanItems = items.map((item) => ({
      menuItemId: item.menuItemId || undefined,
      name: String(item.name || "").trim(),
      quantity: Number(item.quantity),
      price: Number(item.price)
    }));
    if (cleanItems.some((item) => !item.name || !Number.isInteger(item.quantity) || item.quantity < 1 || !Number.isFinite(item.price) || item.price < 0)) {
      return res.status(400).json({ success: false, message: "Invalid order item." });
    }
    const total = cleanItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
    const order = await Order.create({ customerName, phone, address, items: cleanItems, total });
    res.status(201).json({ success: true, message: "Order placed successfully", order });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not place order", error: error.message });
  }
});

router.get("/", async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(20);
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load orders" });
  }
});

export default router;
