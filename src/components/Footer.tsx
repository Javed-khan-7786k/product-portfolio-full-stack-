import React from 'react';
import { Server, Shield, FileUp, FormInput, Heart } from 'lucide-react';
import { InstagramIcon } from './Navbar';

export const Footer: React.FC = () => {
  return (
    <footer style={{
      marginTop: 'auto',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      background: '#070a12',
      padding: '2.5rem 1.5rem 1.5rem',
      color: '#9ca3af',
      fontSize: '0.85rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <div>
          <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: '0 0 0.75rem', fontWeight: 700 }}>
            Javed Khan Product Portfolio
          </h3>
          <p style={{ lineHeight: 1.6, margin: '0 0 1rem' }}>
            Full-Stack Application showcasing client & admin interfaces, built with Express, Mongoose, Multer, Joi, and Formik.
          </p>
          <a
            href="https://www.instagram.com/javed_khan_7786/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-btn"
          >
            <InstagramIcon size={16} /> Follow @javed_khan_7786
          </a>
        </div>

        <div>
          <h4 style={{ color: '#fff', margin: '0 0 0.75rem', fontSize: '0.95rem' }}>Backend Architecture</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Server size={14} style={{ color: '#06b6d4' }} /> Mongoose Schema Models
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileUp size={14} style={{ color: '#ec4899' }} /> Multer File Upload Engine (/uploads)
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={14} style={{ color: '#8b5cf6' }} /> Joi Middleware Payload Validator
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#fff', margin: '0 0 0.75rem', fontSize: '0.95rem' }}>Frontend Architecture</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FormInput size={14} style={{ color: '#38bdf8' }} /> Formik + Yup Form Validation
            </li>
            <li>✨ Dual Admin & Client Modes</li>
            <li>🎨 Glassmorphic Dark UI Design</li>
          </ul>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '2rem auto 0',
        paddingTop: '1rem',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center',
        opacity: 0.7
      }}>
        Crafted with <Heart size={14} style={{ color: '#ec4899', verticalAlign: 'middle' }} /> by Javed Khan | <a href="https://www.instagram.com/javed_khan_7786/" target="_blank" rel="noopener noreferrer" style={{ color: '#06b6d4', textDecoration: 'none' }}>@javed_khan_7786</a>
      </div>
    </footer>
  );
};

export default Footer;