import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ["Meals", "Snacks", "Namkeens", "Sweets"] },
  price: { type: Number, required: true, min: 1 },
  image: { type: String, required: true },
  isVeg: { type: Boolean, default: true },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
