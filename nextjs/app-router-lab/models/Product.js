import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  category: { type: String, required: true },
  thumbnail: { type: String, required: true },
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);