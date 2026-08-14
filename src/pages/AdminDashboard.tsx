import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import type { ProductType } from './ClientShowcase';
import { Plus, Edit2, Trash2, Package, Layers, Mail, DollarSign, UploadCloud, CheckCircle, AlertCircle } from 'lucide-react';

interface InquiryType {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
}

interface AdminDashboardProps {
  products: ProductType[];
  inquiries: InquiryType[];
  onAddProduct: (formData: FormData) => Promise<{ success: boolean; message?: string }>;
  onDeleteProduct: (id: string) => Promise<void>;
  onUpdateInquiryStatus: (id: string, status: string) => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  inquiries,
  onAddProduct,
  onDeleteProduct,
  onUpdateInquiryStatus
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  // Formik for Admin Product Creation
  const formik = useFormik({
    initialValues: {
      name: '',
      subtitle: '',
      category: 'Tech',
      price: 199,
      stock: 10,
      rating: 4.8,
      tags: 'Wireless, Premium, Tech',
      features: 'High Performance, Modern Design, Warranty',
      description: '',
      imageUrl: ''
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Product name is required'),
      subtitle: Yup.string().required('Subtitle is required'),
      category: Yup.string().required('Category is required'),
      price: Yup.number().min(0, 'Price must be non-negative').required('Price is required'),
      stock: Yup.number().min(0).required('Stock count is required'),
      description: Yup.string().min(10, 'Description must be at least 10 characters').required('Description is required')
    }),
    onSubmit: async (values, { resetForm }) => {
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('subtitle', values.subtitle);
      formData.append('category', values.category);
      formData.append('price', String(values.price));
      formData.append('stock', String(values.stock));
      formData.append('rating', String(values.rating));
      formData.append('tags', values.tags);
      formData.append('features', values.features);
      formData.append('description', values.description);
      if (values.imageUrl) formData.append('imageUrl', values.imageUrl);

      if (selectedFile) {
        formData.append('image', selectedFile);
      }

      const res = await onAddProduct(formData);
      if (res.success) {
        setFormFeedback('Product created & uploaded successfully with Multer & Mongoose!');
        resetForm();
        setSelectedFile(null);
        setFilePreview(null);
        setTimeout(() => {
          setFormFeedback(null);
          setShowAddModal(false);
        }, 2000);
      }
    }
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const totalInventoryValue = products.reduce((acc, p) => acc + p.price * p.stock, 0);

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div className="badge-pill">🛡️ Admin Management Console</div>
          <h1 style={{ color: '#fff', margin: '0.2rem 0', fontSize: '2rem' }}>Product & Inventory Control</h1>
          <p style={{ color: '#9ca3af', margin: 0, fontSize: '0.9rem' }}>
            Manage products, upload images via <strong>Multer</strong>, validate via <strong>Joi</strong>, and track customer inquiries.
          </p>
        </div>

        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> Add New Product
        </button>
      </div>

      {/* Analytics Stats Cards */}
      <div className="stats-grid">
        <div className="glass-panel stat-card">
          <div className="stat-icon"><Package size={24} /></div>
          <div>
            <div style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Total Products</div>
            <div style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>{products.length}</div>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(236, 72, 153, 0.15)', color: '#ec4899' }}>
            <Layers size={24} />
          </div>
          <div>
            <div style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Active Categories</div>
            <div style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>
              {new Set(products.map(p => p.category)).size}
            </div>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6' }}>
            <Mail size={24} />
          </div>
          <div>
            <div style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Inquiries Received</div>
            <div style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>{inquiries.length}</div>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon" style={{ background: 'rgba(52, 211, 153, 0.15)', color: '#34d399' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <div style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Total Stock Value</div>
            <div style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>
              ${totalInventoryValue.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <section className="glass-panel" style={{ padding: '1.5rem', marginBottom: '3rem' }}>
        <h2 style={{ color: '#fff', fontSize: '1.3rem', margin: '0 0 1rem' }}>Products Directory (Mongoose Schema)</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Image Source</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }}
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=100&auto=format&fit=crop&q=80'; }}
                      />
                      <div>
                        <div style={{ color: '#fff', fontWeight: 600 }}>{product.name}</div>
                        <div style={{ color: '#9ca3af', fontSize: '0.75rem' }}>{product.subtitle}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{
                      padding: '0.2rem 0.6rem',
                      background: 'rgba(6, 182, 212, 0.15)',
                      color: '#06b6d4',
                      borderRadius: '12px',
                      fontSize: '0.78rem'
                    }}>
                      {product.category}
                    </span>
                  </td>
                  <td style={{ color: '#38bdf8', fontWeight: 700 }}>${product.price}</td>
                  <td>{product.stock} units</td>
                  <td>⭐ {product.rating}</td>
                  <td style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                    {product.imageUrl.startsWith('/uploads') ? '📁 Multer Disk Upload' : '🌐 External URL'}
                  </td>
                  <td>
                    <button
                      onClick={() => onDeleteProduct(product._id)}
                      style={{
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        color: '#f87171',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.8rem'
                      }}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Customer Inquiries Inbox */}
      <section className="glass-panel" style={{ padding: '1.5rem' }}>
        <h2 style={{ color: '#fff', fontSize: '1.3rem', margin: '0 0 1rem' }}>Client Inquiries Inbox</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {inquiries.map(inq => (
            <div key={inq._id} className="glass-card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div>
                  <h4 style={{ color: '#fff', margin: 0, fontSize: '1.05rem' }}>{inq.subject}</h4>
                  <div style={{ color: '#9ca3af', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                    From: <strong>{inq.name}</strong> ({inq.email})
                  </div>
                </div>
                <select
                  value={inq.status}
                  onChange={(e) => onUpdateInquiryStatus(inq._id, e.target.value)}
                  style={{
                    background: '#0f172a',
                    color: inq.status === 'Resolved' ? '#34d399' : '#fbbf24',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '6px',
                    padding: '0.3rem 0.6rem',
                    fontSize: '0.8rem'
                  }}
                >
                  <option value="New">Status: New</option>
                  <option value="In Progress">Status: In Progress</option>
                  <option value="Resolved">Status: Resolved</option>
                </select>
              </div>
              <p style={{ color: '#d1d5db', fontSize: '0.88rem', lineHeight: 1.5, margin: 0 }}>
                "{inq.message}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Add Product Modal (Formik + Multer Upload) */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ color: '#fff', margin: 0, fontSize: '1.4rem' }}>Add Product (Formik + Multer)</h2>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
            </div>

            {formFeedback && (
              <div style={{
                background: 'rgba(52, 211, 153, 0.15)',
                border: '1px solid #34d399',
                color: '#34d399',
                padding: '0.85rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <CheckCircle size={16} /> {formFeedback}
              </div>
            )}

            <form onSubmit={formik.handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="formik-group">
                  <label className="formik-label">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    className="formik-input"
                    placeholder="e.g. Wireless Pro Earbuds"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.name && formik.errors.name && <div className="formik-error">{formik.errors.name}</div>}
                </div>

                <div className="formik-group">
                  <label className="formik-label">Category</label>
                  <select
                    name="category"
                    className="formik-select"
                    value={formik.values.category}
                    onChange={formik.handleChange}
                  >
                    <option value="Tech">Tech</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Smart Devices">Smart Devices</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Software">Software</option>
                  </select>
                </div>
              </div>

              <div className="formik-group">
                <label className="formik-label">Subtitle</label>
                <input
                  type="text"
                  name="subtitle"
                  className="formik-input"
                  placeholder="Short tagline..."
                  value={formik.values.subtitle}
                  onChange={formik.handleChange}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="formik-group">
                  <label className="formik-label">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    className="formik-input"
                    value={formik.values.price}
                    onChange={formik.handleChange}
                  />
                </div>

                <div className="formik-group">
                  <label className="formik-label">Stock Count</label>
                  <input
                    type="number"
                    name="stock"
                    className="formik-input"
                    value={formik.values.stock}
                    onChange={formik.handleChange}
                  />
                </div>

                <div className="formik-group">
                  <label className="formik-label">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    name="rating"
                    className="formik-input"
                    value={formik.values.rating}
                    onChange={formik.handleChange}
                  />
                </div>
              </div>

              {/* Multer Image File Upload */}
              <div className="formik-group">
                <label className="formik-label">Product Image File (Multer Upload)</label>
                <div style={{
                  border: '2px dashed rgba(255, 255, 255, 0.2)',
                  borderRadius: '10px',
                  padding: '1.25rem',
                  textAlign: 'center',
                  background: 'rgba(15, 23, 42, 0.5)',
                  cursor: 'pointer'
                }}>
                  <UploadCloud size={28} style={{ color: '#06b6d4', marginBottom: '0.4rem' }} />
                  <div style={{ fontSize: '0.85rem', color: '#fff' }}>
                    {selectedFile ? selectedFile.name : 'Click to select image file for Multer'}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'block', margin: '0.5rem auto 0', fontSize: '0.8rem', color: '#9ca3af' }}
                  />
                </div>
                {filePreview && (
                  <div style={{ marginTop: '0.75rem', height: '100px', borderRadius: '8px', overflow: 'hidden' }}>
                    <img src={filePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                )}
              </div>

              <div className="formik-group">
                <label className="formik-label">Description</label>
                <textarea
                  name="description"
                  rows={3}
                  className="formik-textarea"
                  placeholder="Detailed product specifications..."
                  value={formik.values.description}
                  onChange={formik.handleChange}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.85rem' }}>
                <Plus size={16} /> Save Product via Multer & Formik
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
