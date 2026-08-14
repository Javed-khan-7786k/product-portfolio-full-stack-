import React from 'react';
import { ShoppingBag, ShieldCheck, Search, Sparkles } from 'lucide-react';

export const InstagramIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

interface NavbarProps {
  mode: 'client' | 'admin';
  setMode: (mode: 'client' | 'admin') => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ mode, setMode, searchTerm, setSearchTerm }) => {
  return (
    <header className="app-navbar">
      <div className="nav-container">
        {/* Brand Logo */}
        <div className="brand-logo">
          <Sparkles size={24} style={{ color: '#06b6d4' }} />
          <span>JAVED KHAN</span>
          <span style={{ fontSize: '0.75rem', opacity: 0.65, fontWeight: 500, letterSpacing: '1px' }}>
            PORTFOLIO
          </span>
        </div>

        {/* Search Bar */}
        <div style={{ position: 'relative', flex: '1', maxWidth: '380px' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }}
          />
          <input
            type="text"
            placeholder="Search products, tech, design..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '0.45rem 1rem 0.45rem 2.4rem',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              color: '#fff',
              fontSize: '0.85rem'
            }}
          />
        </div>

        {/* View Mode Toggle (Client vs Admin) */}
        <div className="mode-badge-toggle">
          <button
            className={`mode-btn ${mode === 'client' ? 'active' : ''}`}
            onClick={() => setMode('client')}
          >
            <ShoppingBag size={14} /> Client Store
          </button>
          <button
            className={`mode-btn ${mode === 'admin' ? 'active' : ''}`}
            onClick={() => setMode('admin')}
          >
            <ShieldCheck size={14} /> Admin Portal
          </button>
        </div>

        {/* Instagram Profile Button */}
        <a
          href="https://www.instagram.com/javed_khan_7786/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-btn"
          title="Visit @javed_khan_7786 on Instagram"
        >
          <InstagramIcon size={16} />
          <span>@javed_khan_7786</span>
        </a>
      </div>
    </header>
  );
};

export default Navbar;