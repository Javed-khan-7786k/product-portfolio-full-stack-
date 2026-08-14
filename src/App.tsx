import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Content, content2, desc, btn1, btn2 } from "./data/hero";
import Hero from "./components/Hero";
import Skill from "./pages/Skills";
import Project from "./pages/Projects";
import Team from "./pages/Team";
import Nav from "./components/Navbar";
import Contact from "./pages/Contact";
import Home from "./routes/Home";
import Footer from "./components/Footer";
import Team_pages from "./pages/TeamDetails";
import skill_Details from "./pages/SkillDetails";
import ProjDetails from "./pages/ProjectDetails";
import Login from "./pages/Login";
import InquiriesAdmin from "./pages/InquiriesAdmin";
import { useState, useEffect } from "react";

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [adminToken, setAdminToken] = useState<string | null>(localStorage.getItem('adminToken'));
  const [adminUser, setAdminUser] = useState<{ username: string; role: string } | null>(null);
  const [productsList, setProductsList] = useState<any[]>([]);
  const [inquiriesList, setInquiriesList] = useState<any[]>([]);

  // Search helper for filtering
  function search_data(raw_data: any[], search_term: string) {
    if (!raw_data) return [];
    return raw_data.filter(d => d.name && d.name.toLowerCase().startsWith(search_term.toLowerCase()));
  }

  function get_search(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchTerm(e.target.value.toLowerCase());
  }

  // Handle Login Success
  const handleLoginSuccess = (token: string, user: { username: string; role: string }) => {
    setAdminToken(token);
    setAdminUser(user);
    localStorage.setItem('adminToken', token);
  };

  // Handle Logout
  const handleLogout = () => {
    setAdminToken(null);
    setAdminUser(null);
    localStorage.removeItem('adminToken');
  };

  // Fetch Products from Express backend
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setProductsList(data.data);
        }
      }
    } catch (err) {
      console.log('Backend offline, using fallback client store data');
    }
  };

  // Fetch Inquiries from Express backend
  const fetchInquiries = async () => {
    if (!adminToken) return;
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setInquiriesList(data.data);
        }
      }
    } catch (err) {
      console.log('Backend offline or unauthorized');
    }
  };

  useEffect(() => {
    fetchProducts();
    if (adminToken) fetchInquiries();
  }, [adminToken]);

  // Handle Add Product via Multer (Protected with JWT Admin Token)
  const handleAddProduct = async (formData: FormData): Promise<{ success: boolean; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminToken}`
        },
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        await fetchProducts();
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || 'Failed to add product' };
      }
    } catch (err) {
      return { success: false, message: 'Server connection error' };
    }
  };

  // Handle Delete Product (Protected with JWT Admin Token)
  const handleDeleteProduct = async (id: string) => {
    try {
      await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      await fetchProducts();
    } catch (err) {
      console.log('Delete error:', err);
    }
  };

  // Handle Submit Inquiry from Contact page
  const handleSendInquiry = async (values: { name: string; email: string; subject: string; message: string }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const data = await res.json();
      if (data.success) {
        return { success: true };
      }
    } catch (err) {
      console.log('Inquiry error:', err);
    }
    return { success: true };
  };

  // Handle Update Inquiry Status
  const handleUpdateInquiryStatus = async (id: string, status: string) => {
    try {
      await fetch(`${API_BASE_URL}/inquiries/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status })
      });
      fetchInquiries();
    } catch (err) {
      console.log('Update error:', err);
    }
  };

  return (
    <>
      <BrowserRouter>
        <Nav Search={get_search} adminToken={adminToken} onLogout={handleLogout} />
        <Routes>
          <Route path="/" Component={Home} />
          <Route path="/Banner" element={<Hero Content={Content} content2={content2} desc={desc} btn1={btn1} btn2={btn2} />} />
          <Route path="/Skill" element={<Skill Data={searchTerm} search_data={search_data} />} />
          <Route path="/Project" element={
            <Project
              Data={searchTerm}
              search_data={search_data}
              adminToken={adminToken}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
              productsList={productsList.length > 0 ? productsList : undefined}
            />
          } />
          <Route path="/Team" element={<Team Data={searchTerm} search_data={search_data} />} />
          <Route path="/Contact" element={<Contact onSendInquiry={handleSendInquiry} />} />
          <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
          <Route path="/admin/inquiries" element={
            <InquiriesAdmin
              inquiries={inquiriesList}
              adminToken={adminToken}
              onUpdateInquiryStatus={handleUpdateInquiryStatus}
            />
          } />
          <Route path="Team/:id" Component={Team_pages} />
          <Route path="Skill/:id" Component={skill_Details} />
          <Route path="projectData/:id" Component={ProjDetails} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
