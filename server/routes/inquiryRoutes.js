import express from 'express';
import Inquiry from '../models/Inquiry.js';
import { validateInquiry } from '../middleware/validate.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

let inMemoryInquiries = [
  {
    _id: 'inq_1',
    name: 'Sarah Connor',
    email: 'sarah@designstudio.io',
    subject: 'Custom UI Kit Order Request',
    message: 'Hello Javed! I saw your Instagram (@javed_khan_7786) and loved the Nova Pro UI Kit. Can we license it for our design studio team?',
    status: 'New',
    createdAt: new Date(Date.now() - 3600000 * 4)
  },
  {
    _id: 'inq_2',
    name: 'Alex Rivera',
    email: 'alex@techventures.co',
    subject: 'CyberWatch Bulk Order & API Integration',
    message: 'We are interested in purchasing 50 units of CyberWatch Ultra Edition for our corporate wellness program.',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 3600000 * 24)
  }
];

// GET /api/inquiries (Protected: Require Admin JWT)
router.get('/', requireAdmin, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    if (inquiries && inquiries.length > 0) {
      return res.json({ success: true, count: inquiries.length, data: inquiries });
    }
  } catch (err) {
    console.log('[API] Using fallback in-memory inquiries data');
  }
  return res.json({ success: true, count: inMemoryInquiries.length, data: inMemoryInquiries });
});

// POST /api/inquiries (Public: Joi Validated)
router.post('/', validateInquiry, async (req, res) => {
  try {
    const validated = req.validatedBody;
    try {
      const newInquiry = new Inquiry(validated);
      const saved = await newInquiry.save();
      return res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully with Mongoose & Joi Validation!',
        data: saved
      });
    } catch (dbErr) {
      const fallbackItem = {
        _id: 'inq_' + Date.now(),
        ...validated,
        status: 'New',
        createdAt: new Date()
      };
      inMemoryInquiries.unshift(fallbackItem);
      return res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully (Fallback mode)',
        data: fallbackItem
      });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/inquiries/:id (Protected: Require Admin JWT)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    try {
      const updated = await Inquiry.findByIdAndUpdate(req.params.id, { status }, { new: true });
      if (updated) return res.json({ success: true, data: updated });
    } catch (dbErr) {
      const item = inMemoryInquiries.find(i => i._id === req.params.id);
      if (item) {
        item.status = status || item.status;
        return res.json({ success: true, data: item });
      }
    }
    return res.status(404).json({ success: false, message: 'Inquiry not found' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
