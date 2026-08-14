import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import authRoutes, { seedAdminUser } from './routes/authRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import teamRoutes from './routes/teamRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Connect Mongoose Database & Seed Admin
connectDB().then(() => seedAdminUser());

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Uploaded Files via Multer
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/team', teamRoutes);

// Health & Info Endpoint
app.use('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'Server Operational',
    timestamp: new Date(),
    architecture: {
      authentication: 'JWT Role-Based Auth (jsonwebtoken & bcryptjs)',
      orm: 'Mongoose Schemas (User, Product, Inquiry, Skill, Team)',
      uploadEngine: 'Multer Disk Storage (/uploads)',
      validator: 'Joi Validation Middleware',
      frontendForm: 'Formik with Yup validation'
    },
    creator: {
      name: 'Javed Khan',
      instagram: 'https://www.instagram.com/javed_khan_7786/',
      handle: '@javed_khan_7786'
    }
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Product Portfolio Full-Stack Server Running on Port ${PORT}`);
  console.log(`🔑 Admin Authentication Endpoint: http://localhost:${PORT}/api/auth/login`);
  console.log(`📸 Instagram Profile Linked: https://www.instagram.com/javed_khan_7786/`);
  console.log(`📁 Uploads Static Path: http://localhost:${PORT}/uploads`);
  console.log(`=======================================================`);
});
