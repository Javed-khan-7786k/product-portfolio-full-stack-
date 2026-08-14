import express from 'express';
import Skill from '../models/Skill.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

let inMemorySkills = [
  { id: 1, _id: 's1', name: 'Development', icon: 'fa-desktop', desc: 'Full-Stack Web & API Development crafted by Javed Khan.' },
  { id: 2, _id: 's2', name: 'Design', icon: 'fa-edit', desc: 'Glassmorphic & Responsive Bootstrap UI/UX Design System.' },
  { id: 3, _id: 's3', name: 'Creativity', icon: 'fa-cogs', desc: 'Mongoose Schemas, Multer uploads, Joi validation & JWT Auth.' }
];

// GET /api/skills (Public)
router.get('/', async (req, res) => {
  try {
    const skills = await Skill.find().sort({ createdAt: -1 });
    if (skills && skills.length > 0) {
      return res.json({ success: true, count: skills.length, data: skills });
    }
  } catch (err) {
    console.log('[API] Using fallback in-memory skills data');
  }
  return res.json({ success: true, count: inMemorySkills.length, data: inMemorySkills });
});

// GET /api/skills/:id (Public - Dynamic Single Skill Fetch)
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const skillItem = await Skill.findById(id);
    if (skillItem) {
      return res.json({ success: true, data: skillItem });
    }
  } catch (err) {
    // Fallback search
  }

  const found = inMemorySkills.find(s => String(s._id) === String(id) || String(s.id) === String(id));
  if (found) {
    return res.json({ success: true, data: found });
  }
  return res.status(404).json({ success: false, message: 'Skill not found' });
});

// POST /api/skills (Protected: Require Admin JWT)
router.post('/', requireAdmin, async (req, res) => {
  try {
    const { name, icon, desc } = req.body;
    try {
      const newSkill = new Skill({ name, icon, desc });
      const saved = await newSkill.save();
      return res.status(201).json({ success: true, message: 'Skill created successfully', data: saved });
    } catch (dbErr) {
      const fallbackItem = { id: Date.now(), _id: 's_' + Date.now(), name, icon, desc };
      inMemorySkills.unshift(fallbackItem);
      return res.status(201).json({ success: true, message: 'Skill created (Fallback)', data: fallbackItem });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/skills/:id (Protected: Require Admin JWT)
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { name, icon, desc } = req.body;
    try {
      const updated = await Skill.findByIdAndUpdate(req.params.id, { name, icon, desc }, { new: true });
      if (updated) return res.json({ success: true, data: updated });
    } catch (dbErr) {
      const index = inMemorySkills.findIndex(s => String(s._id) === String(req.params.id) || String(s.id) === String(req.params.id));
      if (index !== -1) {
        inMemorySkills[index] = { ...inMemorySkills[index], name, icon, desc };
        return res.json({ success: true, data: inMemorySkills[index] });
      }
    }
    return res.status(404).json({ success: false, message: 'Skill not found' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/skills/:id (Protected: Require Admin JWT)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    try {
      await Skill.findByIdAndDelete(req.params.id);
    } catch (dbErr) {
      inMemorySkills = inMemorySkills.filter(s => String(s._id) !== String(req.params.id) && String(s.id) !== String(req.params.id));
    }
    return res.json({ success: true, message: 'Skill deleted successfully' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
