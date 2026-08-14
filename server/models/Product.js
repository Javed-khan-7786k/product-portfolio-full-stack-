import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  subtitle: {
    type: String,
    required: [true, 'Product subtitle is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Tech', 'UI/UX Design', 'Accessories', 'Smart Devices', 'Software']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  imageUrl: {
    type: String,
    required: [true, 'Product image URL is required']
  },
  tags: {
    type: [String],
    default: []
  },
  features: {
    type: [String],
    default: []
  },
  stock: {
    type: Number,
    default: 10,
    min: 0
  },
  rating: {
    type: Number,
    default: 4.8,
    min: 1,
    max: 5
  },
  instagramLink: {
    type: String,
    default: 'https://www.instagram.com/javed_khan_7786/'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;
