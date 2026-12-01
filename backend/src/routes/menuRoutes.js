import { Router } from "express";
import MenuItem from "../models/MenuItem.js";
import { sampleMenu } from "../data/menu.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    let items = await MenuItem.find().sort({ category: 1, name: 1 });
    if (items.length === 0) {
      await MenuItem.insertMany(sampleMenu);
      items = await MenuItem.find().sort({ category: 1, name: 1 });
    }
    res.json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not load menu", error: error.message });
  }
});

export default router;
