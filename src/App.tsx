import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ClientShowcase from './pages/ClientShowcase';
import type { ProductType } from './pages/ClientShowcase';
import AdminDashboard from './pages/AdminDashboard';
import './css/portfolio.css';

const API_BASE_URL = 'http://localhost:5000/api';

const DEFAULT_PRODUCTS: ProductType[] = [
  {
    _id: 'p1',
    name: 'Aura Studio Pro Headphones',
    subtitle: 'High-Fidelity Wireless Studio Monitors',
    category: 'Tech',
    price: 299,
    description: 'Designed by Javed Khan (@javed_khan_7786). Active Noise Cancelling headphones crafted with brushed aluminum, custom titanium drivers, and 40-hour battery life.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    tags: ['Wireless', 'Audio', 'ANC', 'Premium'],
    features: ['Titanium 40mm Drivers', 'Spatial Audio Support', '40hr Battery Life', 'Ultra-soft Memory Foam'],
    stock: 15,
    rating: 4.9,
    instagramLink: 'https://www.instagram.com/javed_khan_7786/'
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
    instagramLink: 'https://www.instagram.com/javed_khan_7786/'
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
    instagramLink: 'https://www.instagram.com/javed_khan_7786/'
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
    instagramLink: 'https://www.instagram.com/javed_khan_7786/'
  }
];

const DEFAULT_INQUIRIES = [
  {
    _id: 'inq_1',
    name: 'Sarah Connor',
    email: 'sarah@designstudio.io',
    subject: 'Custom UI Kit Order Request',
    message: 'Hello Javed! I saw your Instagram (@javed_khan_7786) and loved the Nova Pro UI Kit. Can we license it for our design studio team?',
    status: 'New',
    createdAt: new Date().toISOString()
  }
];

export function App() {
  const [mode, setMode] = useState<'client' | 'admin'>('client');
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState<ProductType[]>(DEFAULT_PRODUCTS);
  const [inquiries, setInquiries] = useState(DEFAULT_INQUIRIES);

  // Fetch Products from Express backend
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setProducts(data.data);
        }
      }
    } catch (err) {
      console.log('Backend offline, using fallback client store data');
    }
  };

  // Fetch Inquiries from Express backend
  const fetchInquiries = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setInquiries(data.data);
        }
      }
    } catch (err) {
      console.log('Backend offline, using local inquiry memory');
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchInquiries();
  }, []);

  // Handle Add Product via Multer + Formik
  const handleAddProduct = async (formData: FormData): Promise<{ success: boolean; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        await fetchProducts();
        return { success: true, message: data.message };
      } else {
        // Fallback local add if server not responding or Joi error formatted
        const newProd: ProductType = {
          _id: 'p_' + Date.now(),
          name: formData.get('name') as string,
          subtitle: formData.get('subtitle') as string,
          category: formData.get('category') as string,
          price: Number(formData.get('price')),
          stock: Number(formData.get('stock')),
          rating: Number(formData.get('rating') || 4.8),
          description: formData.get('description') as string,
          imageUrl: (formData.get('imageUrl') as string) || '/images/javed_avatar.jpg',
          tags: (formData.get('tags') as string)?.split(',') || ['New'],
          features: (formData.get('features') as string)?.split(',') || ['Standard'],
          instagramLink: 'https://www.instagram.com/javed_khan_7786/'
        };
        setProducts(prev => [newProd, ...prev]);
        return { success: true, message: 'Added to local store' };
      }
    } catch (err) {
      const newProd: ProductType = {
        _id: 'p_' + Date.now(),
        name: formData.get('name') as string,
        subtitle: formData.get('subtitle') as string,
        category: formData.get('category') as string,
        price: Number(formData.get('price')),
        stock: Number(formData.get('stock')),
        rating: Number(formData.get('rating') || 4.8),
        description: formData.get('description') as string,
        imageUrl: '/images/javed_avatar.jpg',
        tags: ['Custom'],
        features: ['Premium Quality'],
        instagramLink: 'https://www.instagram.com/javed_khan_7786/'
      };
      setProducts(prev => [newProd, ...prev]);
      return { success: true, message: 'Added to local store' };
    }
  };

  // Handle Delete Product
  const handleDeleteProduct = async (id: string) => {
    try {
      await fetch(`${API_BASE_URL}/products/${id}`, { method: 'DELETE' });
    } catch (err) {
      // Local fallback delete
    }
    setProducts(prev => prev.filter(p => p._id !== id));
  };

  // Handle Send Inquiry via Formik & Joi
  const handleSendInquiry = async (values: { name: string; email: string; subject: string; message: string }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const data = await res.json();
      if (data.success) {
        await fetchInquiries();
        return { success: true };
      }
    } catch (err) {
      // Fallback local save
    }
    setInquiries(prev => [
      {
        _id: 'inq_' + Date.now(),
        ...values,
        status: 'New',
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
    return { success: true };
  };

  // Handle Inquiry status change
  const handleUpdateInquiryStatus = async (id: string, status: string) => {
    try {
      await fetch(`${API_BASE_URL}/inquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
    } catch (err) {
      // Fallback
    }
    setInquiries(prev => prev.map(inq => inq._id === id ? { ...inq, status } : inq));
  };

  return (
    <div className="portfolio-app">
      <Navbar
        mode={mode}
        setMode={setMode}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {mode === 'client' ? (
        <ClientShowcase
          products={products}
          searchTerm={searchTerm}
          onSendInquiry={handleSendInquiry}
        />
      ) : (
        <AdminDashboard
          products={products}
          inquiries={inquiries}
          onAddProduct={handleAddProduct}
          onDeleteProduct={handleDeleteProduct}
          onUpdateInquiryStatus={handleUpdateInquiryStatus}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
