import express from 'express';
import Team from '../models/Team.js';
import { upload } from '../middleware/multer.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

let inMemoryTeam = [
  {
    id: 1,
    _id: 't1',
    name: 'Javed Khan',
    role: 'Lead Full-Stack Developer & Designer',
    img: '/images/javed_avatar.jpg',
    desc: 'Architect of Mongoose schemas, Multer upload engine, Joi validation, Formik forms & JWT role-based security.',
    instagramLink: 'https://www.instagram.com/javed_khan_7786/'
  },
  {
    id: 2,
    _id: 't2',
    name: 'Sarah Connor',
    role: 'UI/UX Specialist',
    img: 'images/team2.jpg',
    desc: 'Expert in Bootstrap grid system layouts, responsive interfaces, and modern frontend styling.',
    instagramLink: 'https://www.instagram.com/javed_khan_7786/'
  },
  {
    id: 3,
    _id: 't3',
    name: 'Alex Rivera',
    role: 'Backend Architect',
    img: 'images/team3.jpg',
    desc: 'Specialist in RESTful API development, JWT security protocols, and Express server optimization.',
    instagramLink: 'https://www.instagram.com/javed_khan_7786/'
  }
];

// GET /api/team (Public)
router.get('/', async (req, res) => {
  try {
    const team = await Team.find().sort({ createdAt: -1 });
    if (team && team.length > 0) {
      return res.json({ success: true, count: team.length, data: team });
    }
  } catch (err) {
    console.log('[API] Using fallback in-memory team data');
  }
  return res.json({ success: true, count: inMemoryTeam.length, data: inMemoryTeam });
});

// GET /api/team/:id (Public - Dynamic Single Team Fetch)
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const teamMember = await Team.findById(id);
    if (teamMember) {
      return res.json({ success: true, data: teamMember });
    }
  } catch (err) {
    // Fallback search
  }

  const found = inMemoryTeam.find(t => String(t._id) === String(id) || String(t.id) === String(id));
  if (found) {
    return res.json({ success: true, data: found });
  }
  return res.status(404).json({ success: false, message: 'Team member not found' });
});

// POST /api/team (Protected: Require Admin JWT + Multer Upload)
router.post('/', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, role, desc } = req.body;
    let img = req.body.img || '/images/javed_avatar.jpg';
    if (req.file) {
      img = `/uploads/${req.file.filename}`;
    }

    const teamData = { name, role, img, desc, instagramLink: 'https://www.instagram.com/javed_khan_7786/' };

    try {
      const newTeam = new Team(teamData);
      const saved = await newTeam.save();
      return res.status(201).json({ success: true, message: 'Team member added successfully', data: saved });
    } catch (dbErr) {
      const fallbackItem = { id: Date.now(), _id: 't_' + Date.now(), ...teamData };
      inMemoryTeam.unshift(fallbackItem);
      return res.status(201).json({ success: true, message: 'Team member added (Fallback)', data: fallbackItem });
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/team/:id (Protected: Require Admin JWT)
router.put('/:id', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    let updateData = { ...req.body };
    if (req.file) {
      updateData.img = `/uploads/${req.file.filename}`;
    }

    try {
      const updated = await Team.findByIdAndUpdate(req.params.id, updateData, { new: true });
      if (updated) return res.json({ success: true, data: updated });
    } catch (dbErr) {
      const index = inMemoryTeam.findIndex(t => String(t._id) === String(req.params.id) || String(t.id) === String(req.params.id));
      if (index !== -1) {
        inMemoryTeam[index] = { ...inMemoryTeam[index], ...updateData };
        return res.json({ success: true, data: inMemoryTeam[index] });
      }
    }
    return res.status(404).json({ success: false, message: 'Team member not found' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/team/:id (Protected: Require Admin JWT)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    try {
      await Team.findByIdAndDelete(req.params.id);
    } catch (dbErr) {
      inMemoryTeam = inMemoryTeam.filter(t => String(t._id) !== String(req.params.id) && String(t.id) !== String(req.params.id));
    }
    return res.json({ success: true, message: 'Team member deleted' });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
