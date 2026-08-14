import express from 'express';
import Product from '../models/Product.js';
import { upload } from '../middleware/multer.js';
import { validateProduct } from '../middleware/validate.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

let inMemoryProducts = [
  {
    _id: 'p1',
    name: 'Aura Studio Pro Headphones',
    subtitle: 'High-Fidelity Wireless Studio Monitors',
    category: 'Tech',
    price: 299,
    description: 'Designed by Javed Khan. Active Noise Cancelling headphones crafted with brushed aluminum, custom titanium drivers, and 40-hour battery life.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    tags: ['Wireless', 'Audio', 'ANC', 'Premium'],
    features: ['Titanium 40mm Drivers', 'Spatial Audio Support', '40hr Battery Life', 'Ultra-soft Memory Foam'],
    stock: 15,
    rating: 4.9,
    instagramLink: 'https://www.instagram.com/javed_khan_7786/',
    createdAt: new Date()
  },
  {
    _id: 'p2',
    name: 'CyberWatch Ultra Edition',
    subtitle: 'Next-Gen AMOLED Smart Fitness Tracker',
    category: 'Smart Devices',
    price: 449,
    description: 'Ultra-durable sapphire glass smart watch featuring bio-metric tracking, built-in GPS, cellular connectivity, and custom watch faces by Javed Khan.',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    tags: ['Fitness', 'AMOLED', 'GPS', 'Waterproof'],
    features: ['1.9" Sapphire Display', 'Dual-frequency GPS', 'ECG & SpO2 Sensors', '100m Water Resistance'],
    stock: 8,
    rating: 4.8,
    instagramLink: 'https://www.instagram.com/javed_khan_7786/',
    createdAt: new Date()
  },
  {
    _id: 'p3',
    name: 'Nova Pro Glassmorphism UI Kit',
    subtitle: 'Figma & React Design System for Web Apps',
    category: 'UI/UX Design',
    price: 79,
    description: 'Comprehensive UI design system crafted for modern web applications. Includes 250+ customizable dark mode components, animations, and icons.',
    imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80',
    tags: ['Figma', 'React', 'UI Kit', 'Dark Mode'],
    features: ['250+ UI Components', 'Full Light & Dark Theme', 'React & Tailwind Code', 'Lifetime Updates'],
    stock: 99,
    rating: 5.0,
    instagramLink: 'https://www.instagram.com/javed_khan_7786/',
    createdAt: new Date()
  },
  {
    _id: 'p4',
    name: 'ErgoBlade Mechanical Keyboard',
    subtitle: 'Custom RGB Gasket-Mounted Wireless Keyboard',
    category: 'Accessories',
    price: 189,
    description: 'Hot-swappable mechanical keyboard engineered with CNC anodized aluminum case, lubricated linear switches, and customizable RGB lighting backplate.',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
    tags: ['Keyboard', 'Mechanical', 'RGB', 'Wireless'],
    features: ['Gasket Mount System', 'Hot-Swappable Switches', 'Tri-Mode Connection', 'PBT Keycaps'],
    stock: 12,
    rating: 4.7,
    instagramLink: 'https://www.instagram.com/javed_khan_7786/',
    createdAt: new Date()
  }
];

// GET /api/products (Public)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    if (products && products.length > 0) {
      return res.json({ success: true, count: products.length, data: products });
    }
  } catch (err) {
    console.log('[API] Using fallback in-memory products data');
  }
  return res.json({ success: true, count: inMemoryProducts.length, data: inMemoryProducts });
});

// GET /api/products/:id (Public)
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) return res.json({ success: true, data: product });
  } catch (err) {
    const found = inMemoryProducts.find(p => p._id === req.params.id);
    if (found) return res.json({ success: true, data: found });
  }
  return res.status(404).json({ success: false, message: 'Product not found' });
});

// POST /api/products (Protected: Require Admin JWT + Multer Upload + Joi Validation)
router.post('/', requireAdmin, upload.single('image'), validateProduct, async (req, res) => {
  try {
    const validated = req.validatedBody;
    
    let imageUrl = validated.imageUrl || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80';
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const productData = {
      ...validated,
      imageUrl,
      instagramLink: 'https://www.instagram.com/javed_khan_7786/'
    };

    try {
      const newProduct = new Product(productData);
      const saved = await newProduct.save();
      return res.status(201).json({
        success: true,
        message: 'Product created successfully with Mongoose & Multer',
        data: saved
      });
    } catch (dbErr) {
      const fallbackItem = {
        _id: 'p_' + Date.now(),
        ...productData,
        createdAt: new Date()
      };
      inMemoryProducts.unshift(fallbackItem);
      return res.status(201).json({
        success: true,
        message: 'Product created successfully (Fallback mode)',
        data: fallbackItem
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/products/:id (Protected: Require Admin JWT)
router.put('/:id', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    let updateData = { ...req.body };
    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    try {
      const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
      if (updated) return res.json({ success: true, message: 'Product updated', data: updated });
    } catch (dbErr) {
      const index = inMemoryProducts.findIndex(p => p._id === req.params.id);
      if (index !== -1) {
        inMemoryProducts[index] = { ...inMemoryProducts[index], ...updateData };
        return res.json({ success: true, message: 'Product updated', data: inMemoryProducts[index] });
      }
    }
    return res.status(404).json({ success: false, message: 'Product not found' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE /api/products/:id (Protected: Require Admin JWT)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    try {
      await Product.findByIdAndDelete(req.params.id);
    } catch (dbErr) {
      inMemoryProducts = inMemoryProducts.filter(p => p._id !== req.params.id);
    }
    return res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
