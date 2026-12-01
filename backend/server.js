import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import menuRoutes from "./src/routes/menuRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";

dotenv.config();
const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173","https://food-ordering-app-dnol-tau.vercel.app/")
  .split(",").map((origin) => origin.trim());

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS"));
  }
}));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Food Ordering API is running" });
});
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 5000;
const start = async () => {
  try {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing. Add it to backend/.env");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("Startup error:", error.message);
    process.exit(1);
  }
};
start();
