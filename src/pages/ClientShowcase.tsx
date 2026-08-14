import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Star, ShoppingCart, Info, CheckCircle, Send, Package, Filter, ExternalLink } from 'lucide-react';
import { InstagramIcon } from '../components/Navbar';

export interface ProductType {
  _id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
  tags: string[];
  features: string[];
  stock: number;
  rating: number;
  instagramLink?: string;
}

interface ClientShowcaseProps {
  products: ProductType[];
  searchTerm: string;
  onSendInquiry: (values: { name: string; email: string; subject: string; message: string }) => Promise<{ success: boolean; message?: string }>;
}

export const ClientShowcase: React.FC<ClientShowcaseProps> = ({ products, searchTerm, onSendInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);

  const categories = ['All', 'Tech', 'UI/UX Design', 'Smart Devices', 'Accessories', 'Software'];

  // Formik validation schema with Yup
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      message: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
      email: Yup.string().email('Invalid email address').required('Email is required'),
      subject: Yup.string().min(3, 'Subject must be at least 3 characters').required('Subject is required'),
      message: Yup.string().min(5, 'Message must be at least 5 characters').required('Message is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      const res = await onSendInquiry(values);
      if (res.success) {
        setInquirySuccess('Your inquiry has been submitted successfully with Formik & Joi Validation!');
        resetForm();
        setTimeout(() => setInquirySuccess(null), 5000);
      }
    }
  });

  // Filter products by search & category
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Hero Section with Javed Khan Creator Card */}
      <section className="hero-wrapper">
        <div className="hero-content">
          <div>
            <div className="badge-pill">✨ Featured Creator & Portfolio</div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0.5rem 0 1rem', lineHeight: 1.2 }}>
              Innovative Products & <span style={{
                background: 'linear-gradient(135deg, #06b6d4, #ec4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>UI Design Systems</span>
            </h1>
            <p style={{ color: '#9ca3af', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '600px', margin: '0 0 1.5rem' }}>
              Explore high-fidelity tech products, sleek smart accessories, and glassmorphic design systems engineered by <strong>Javed Khan</strong>. Powered by Express, Mongoose Schemas, Multer uploads, Joi validation, and Formik forms.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className="tech-tag">🚀 Node.js / Express API</span>
              <span className="tech-tag">📦 Mongoose Schemas</span>
              <span className="tech-tag">📸 Multer Image Uploads</span>
              <span className="tech-tag">🛡️ Joi Validation</span>
              <span className="tech-tag">📝 Formik Forms</span>
            </div>
          </div>

          {/* Creator Instagram Card */}
          <div className="glass-panel creator-card">
            <div className="creator-avatar-wrap">
              <img
                src="/images/javed_avatar.jpg"
                alt="Javed Khan"
                className="creator-avatar"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80';
                }}
              />
            </div>
            <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.2rem', color: '#fff' }}>Javed Khan</h3>
            <p style={{ color: '#06b6d4', fontSize: '0.85rem', margin: '0 0 1rem', fontWeight: 600 }}>
              Product Designer & Full-Stack Developer
            </p>
            <a
              href="https://www.instagram.com/javed_khan_7786/"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-btn"
              style={{ width: '100%', justifyContent: 'center', boxSizing: 'border-box' }}
            >
              <InstagramIcon size={16} /> View Instagram (@javed_khan_7786)
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* Category Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="category-bar">
            {categories.map(cat => (
              <button
                key={cat}
                className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div style={{ color: '#9ca3af', fontSize: '0.85rem' }}>
            Showing <strong>{filteredProducts.length}</strong> products
          </div>
        </div>

        {/* Product Grid */}
        <div className="product-grid">
          {filteredProducts.map(product => (
            <div key={product._id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="product-img-container">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-img"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80';
                  }}
                />
                <span className="price-tag">${product.price}</span>
              </div>

              <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#06b6d4', fontWeight: 700, letterSpacing: '0.5px' }}>
                    {product.category}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: '#fbbf24', fontWeight: 600 }}>
                    <Star size={13} fill="#fbbf24" /> {product.rating}
                  </span>
                </div>

                <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.1rem', color: '#fff', fontWeight: 700 }}>
                  {product.name}
                </h3>
                <p style={{ color: '#9ca3af', fontSize: '0.83rem', margin: '0 0 1rem', lineHeight: 1.4, flex: 1 }}>
                  {product.subtitle}
                </p>

                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  {product.tags && product.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} style={{
                      fontSize: '0.7rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '4px',
                      color: '#d1d5db'
                    }}>
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => setSelectedProduct(product)}
                >
                  <Info size={15} /> View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Product Details Modal */}
        {selectedProduct && (
          <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#06b6d4', fontWeight: 700, textTransform: 'uppercase' }}>
                    {selectedProduct.category}
                  </span>
                  <h2 style={{ margin: '0.2rem 0', color: '#fff', fontSize: '1.5rem' }}>{selectedProduct.name}</h2>
                  <p style={{ margin: 0, color: '#9ca3af', fontSize: '0.9rem' }}>{selectedProduct.subtitle}</p>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  style={{ background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>

              <div style={{ height: '260px', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.25rem' }}>
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#38bdf8' }}>${selectedProduct.price}</span>
                <span style={{ fontSize: '0.85rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                  <Package size={16} /> {selectedProduct.stock} units available
                </span>
              </div>

              <p style={{ color: '#d1d5db', lineHeight: 1.6, fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                {selectedProduct.description}
              </p>

              {selectedProduct.features && selectedProduct.features.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ color: '#fff', margin: '0 0 0.5rem', fontSize: '0.9rem' }}>Key Features:</h4>
                  <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#9ca3af', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {selectedProduct.features.map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a
                  href="https://www.instagram.com/javed_khan_7786/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="instagram-btn"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <InstagramIcon size={16} /> View on Instagram @javed_khan_7786
                </a>
                <button
                  className="btn-primary"
                  onClick={() => {
                    setSelectedProduct(null);
                    const formElement = document.getElementById('contact-form-section');
                    if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Send size={15} /> Request Quote
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contact / Project Request Form (Formik + Yup) */}
        <section id="contact-form-section" style={{ marginTop: '4rem' }} className="glass-panel" >
          <div style={{ padding: '2.5rem' }}>
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2rem' }}>
              <div className="badge-pill">📝 Formik Powered Form</div>
              <h2 style={{ color: '#fff', fontSize: '1.8rem', margin: '0.4rem 0' }}>Request a Custom Order / Inquiry</h2>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
                Send a direct message to Javed Khan. Validated on frontend via <strong>Formik & Yup</strong> and backend via <strong>Joi Middleware</strong>.
              </p>
            </div>

            {inquirySuccess && (
              <div style={{
                background: 'rgba(52, 211, 153, 0.15)',
                border: '1px solid #34d399',
                color: '#34d399',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: 600
              }}>
                <CheckCircle size={18} /> {inquirySuccess}
              </div>
            )}

            <form onSubmit={formik.handleSubmit} style={{ maxWidth: '650px', margin: '0 auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="formik-group">
                  <label className="formik-label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    className="formik-input"
                    placeholder="e.g. Rahul Sharma"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.name && formik.errors.name && (
                    <div className="formik-error">{formik.errors.name}</div>
                  )}
                </div>

                <div className="formik-group">
                  <label className="formik-label">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    className="formik-input"
                    placeholder="e.g. rahul@example.com"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.email && formik.errors.email && (
                    <div className="formik-error">{formik.errors.email}</div>
                  )}
                </div>
              </div>

              <div className="formik-group">
                <label className="formik-label">Subject / Product Interest</label>
                <input
                  type="text"
                  name="subject"
                  className="formik-input"
                  placeholder="e.g. Custom Bulk Order for Aura Studio Pro"
                  value={formik.values.subject}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.subject && formik.errors.subject && (
                  <div className="formik-error">{formik.errors.subject}</div>
                )}
              </div>

              <div className="formik-group">
                <label className="formik-label">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  className="formik-textarea"
                  placeholder="Detail your requirements..."
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.message && formik.errors.message && (
                  <div className="formik-error">{formik.errors.message}</div>
                )}
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                <Send size={16} /> Submit Inquiry via Formik & Joi
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ClientShowcase;
