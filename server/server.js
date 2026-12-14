import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import { menuItems } from "./data/menu.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";

dotenv.config();
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "TM Recipes API" }));
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => res.status(404).json({ message: "That API route does not exist." }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === "ValidationError") return res.status(400).json({ message: "Please check the information and try again." });
  res.status(500).json({ message: "Something went wrong. Please try again in a moment." });
});

const PORT = process.env.PORT || 5000;
const start = async () => {
  try {
    if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing. Copy .env.example to .env and set it.");
    await mongoose.connect(process.env.MONGODB_URI);
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(menuItems);
      console.log(`Added ${menuItems.length} starter menu items.`);
    }
    app.listen(PORT, () => console.log(`TM Recipes API running on http://localhost:${PORT}`));
  } catch (error) {
    console.error("Server could not start:", error.message);
    process.exit(1);
  }
};

start();
