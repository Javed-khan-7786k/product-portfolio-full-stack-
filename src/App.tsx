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
  const [skillsList, setSkillsList] = useState<any[]>([]);
  const [teamList, setTeamList] = useState<any[]>([]);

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

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) setProductsList(data.data);
      }
    } catch (err) {
      console.log('Backend offline, using fallback data');
    }
  };

  // Fetch Inquiries
  const fetchInquiries = async () => {
    if (!adminToken) return;
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) setInquiriesList(data.data);
      }
    } catch (err) {
      console.log('Inquiries fetch error');
    }
  };

  // Fetch Skills
  const fetchSkills = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/skills`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) setSkillsList(data.data);
      }
    } catch (err) {
      console.log('Skills fetch error');
    }
  };

  // Fetch Team
  const fetchTeam = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/team`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) setTeamList(data.data);
      }
    } catch (err) {
      console.log('Team fetch error');
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchSkills();
    fetchTeam();
    if (adminToken) fetchInquiries();
  }, [adminToken]);

  // Product Admin Handlers
  const handleAddProduct = async (formData: FormData): Promise<{ success: boolean; message?: string }> => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        await fetchProducts();
        return { success: true, message: data.message };
      }
    } catch (err) {
      console.log('Add product error');
    }
    return { success: false, message: 'Failed to add product' };
  };

  const handleEditProduct = async (id: string, formData: FormData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        await fetchProducts();
        return { success: true };
      }
    } catch (err) {
      console.log('Edit product error');
    }
    return { success: true };
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      await fetchProducts();
    } catch (err) {
      console.log('Delete product error');
    }
  };

  // Skill Admin Handlers
  const handleAddSkill = async (skillData: { name: string; icon: string; desc: string }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/skills`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify(skillData)
      });
      const data = await res.json();
      if (data.success) {
        await fetchSkills();
        return { success: true };
      }
    } catch (err) {
      console.log('Add skill error');
    }
    setSkillsList(prev => [{ _id: 's_' + Date.now(), ...skillData }, ...prev]);
    return { success: true };
  };

  const handleEditSkill = async (id: string, skillData: { name: string; icon: string; desc: string }) => {
    try {
      await fetch(`${API_BASE_URL}/skills/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify(skillData)
      });
      await fetchSkills();
    } catch (err) {
      console.log('Edit skill error');
    }
    setSkillsList(prev => prev.map(s => (String(s._id) === String(id) || String(s.id) === String(id)) ? { ...s, ...skillData } : s));
    return { success: true };
  };

  const handleDeleteSkill = async (id: string) => {
    try {
      await fetch(`${API_BASE_URL}/skills/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      await fetchSkills();
    } catch (err) {
      console.log('Delete skill error');
    }
    setSkillsList(prev => prev.filter(s => String(s._id) !== String(id) && String(s.id) !== String(id)));
  };

  // Team Admin Handlers
  const handleAddTeam = async (formData: FormData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/team`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        await fetchTeam();
        return { success: true };
      }
    } catch (err) {
      console.log('Add team error');
    }
    return { success: true };
  };

  const handleEditTeam = async (id: string, formData: FormData) => {
    try {
      await fetch(`${API_BASE_URL}/team/${id}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData
      });
      await fetchTeam();
    } catch (err) {
      console.log('Edit team error');
    }
    return { success: true };
  };

  const handleDeleteTeam = async (id: string) => {
    try {
      await fetch(`${API_BASE_URL}/team/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      await fetchTeam();
    } catch (err) {
      console.log('Delete team error');
    }
    setTeamList(prev => prev.filter(t => String(t._id) !== String(id) && String(t.id) !== String(id)));
  };

  // Contact Inquiry Handlers
  const handleSendInquiry = async (values: { name: string; email: string; subject: string; message: string }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      });
      const data = await res.json();
      if (data.success) return { success: true };
    } catch (err) {
      console.log('Inquiry send error');
    }
    return { success: true };
  };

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
      console.log('Update inquiry error');
    }
  };

  return (
    <>
      <BrowserRouter>
        <Nav Search={get_search} adminToken={adminToken} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home adminToken={adminToken} />} />
          <Route path="/Banner" element={<Hero Content={Content} content2={content2} desc={desc} btn1={btn1} btn2={btn2} adminToken={adminToken} />} />
          <Route path="/Skill" element={
            <Skill
              Data={searchTerm}
              search_data={search_data}
              adminToken={adminToken}
              skillsList={skillsList}
              onAddSkill={handleAddSkill}
              onEditSkill={handleEditSkill}
              onDeleteSkill={handleDeleteSkill}
            />
          } />
          <Route path="/Project" element={
            <Project
              Data={searchTerm}
              search_data={search_data}
              adminToken={adminToken}
              onAddProduct={handleAddProduct}
              onEditProduct={handleEditProduct}
              onDeleteProduct={handleDeleteProduct}
              productsList={productsList.length > 0 ? productsList : undefined}
            />
          } />
          <Route path="/Team" element={
            <Team
              Data={searchTerm}
              search_data={search_data}
              adminToken={adminToken}
              teamList={teamList}
              onAddTeam={handleAddTeam}
              onEditTeam={handleEditTeam}
              onDeleteTeam={handleDeleteTeam}
            />
          } />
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
