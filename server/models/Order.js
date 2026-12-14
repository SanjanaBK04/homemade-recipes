import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customer: {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, match: /^[0-9+\-\s]{10,15}$/ },
    address: { type: String, required: true, trim: true, maxlength: 300 }
  },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1, max: 20 },
    price: { type: Number, required: true, min: 1 }
  }],
  total: { type: Number, required: true, min: 1 },
  status: { type: String, enum: ["Received", "Preparing", "Ready", "Delivered"], default: "Received" }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
