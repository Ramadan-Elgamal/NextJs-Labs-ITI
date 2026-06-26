import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this product.'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description.'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price.'],
  },
  rating: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    required: [true, 'Please provide a category.'],
  },
  thumbnail: {
    type: String,
    required: [true, 'Please provide an image URL.'],
  },
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);