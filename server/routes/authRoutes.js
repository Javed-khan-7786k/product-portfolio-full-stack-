import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { JWT_SECRET } from '../middleware/auth.js';
import { validateLogin } from '../middleware/validate.js';

const router = express.Router();

// Seed Default Admin User into MongoDB
export const seedAdminUser = async () => {
  try {
    const existingAdmin = await User.findOne({ username: 'admin' });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        username: 'admin',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('🔑 [Auth] Default Admin account created: (admin / admin123)');
    }
  } catch (err) {
    console.log('🔑 [Auth] Admin seed ready for fallback mode');
  }
};

// POST /api/auth/login (Joi Validated & JWT Signed)
router.post('/login', validateLogin, async (req, res) => {
  try {
    const { username, password } = req.validatedBody;

    let user = null;
    try {
      user = await User.findOne({ username: username.toLowerCase() });
    } catch (dbErr) {
      console.log('[Auth] Database offline, checking fallback admin credentials');
    }

    // Direct match check if user found in Mongoose DB
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ success: false, message: 'Invalid Admin Credentials' });
      }

      const token = jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '1d' }
      );

      return res.json({
        success: true,
        message: 'Admin Authentication Successful!',
        token,
        user: {
          username: user.username,
          role: user.role
        }
      });
    }

    // Fallback Admin Verification if DB offline or initial seed
    if (username.toLowerCase() === 'admin' && password === 'admin123') {
      const token = jwt.sign(
        { id: 'admin_fallback_id', username: 'admin', role: 'admin' },
        JWT_SECRET,
        { expiresIn: '1d' }
      );

      return res.json({
        success: true,
        message: 'Admin Authentication Successful (Fallback Mode)!',
        token,
        user: {
          username: 'admin',
          role: 'admin'
        }
      });
    }

    return res.status(400).json({ success: false, message: 'Invalid Admin Username or Password' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/auth/me (Verify JWT Token)
router.get('/me', async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ success: false, message: 'No Token Provided' });

  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : authHeader;
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return res.json({ success: true, user: decoded });
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token Expired or Invalid' });
  }
});

export default router;
