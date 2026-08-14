# 🚀 Full-Stack React & Express Product Portfolio

A modern, high-performance, full-stack product portfolio web application built with **React (TypeScript)**, **Bootstrap 4**, **Express.js**, **MongoDB (Mongoose)**, **Multer File Storage Engine**, **Formik & Yup Validation**, **Joi API Validation**, and **JWT Role-Based Admin Security**.

Designed and Developed by **Javed Khan** ([@javed_khan_7786](https://www.instagram.com/javed_khan_7786/)).

---

## ✨ Features

- **🎨 Modern Bootstrap 4 UI**: Soft 10% muted color scheme, crisp dark typography (`#111827`), amber accents (`#f59e0b`), white card containers, and smooth hover micro-animations.
- **🔐 JWT Role-Based Admin Security**: Secured Admin Login portal (`/login`) with show/hide password toggle, auto-fill demo credentials, and JWT token authorization.
- **🛠️ Site-Wide Admin CRUD Operations**:
  - **Hero Banner**: Edit headline, description, and button labels live via Formik modal.
  - **Products & Catalog**: Add and Edit products with **Multer file upload engine**, social media links (Instagram, GitHub), category filters, client rating badges, and instant Delete triggers.
  - **Skills Catalog**: Add and Edit skills with FontAwesome icon selector and Delete triggers.
  - **Team Members**: Add and Edit team members with **Multer profile photo upload**, social links (Instagram, GitHub, LinkedIn), and Delete triggers.
  - **Client Inquiries Inbox**: View inquiry messages submitted via Contact page and manage status filters.
- **📱 2-Column Grid Detail Pages**: Dynamic single-item data fetching for Product Details, Skill Details, and Team Member Details with Client Rating badges and Live Instagram Preview buttons.
- **🛡️ 3-Tier Validation Architecture**:
  1. **Frontend**: Formik + Yup real-time error feedback under input fields.
  2. **Backend**: Express Joi schema validation middleware for API endpoints.
  3. **Database**: Mongoose Schema rules (`required`, `trim`, `enum`, `default`).

---

## 💻 Tech Stack

- **Frontend**: React 18, TypeScript, React Router DOM v6, Formik, Yup, Bootstrap 4, FontAwesome 5.
- **Backend**: Node.js, Express.js REST API, Multer (Disk Storage), Joi, JSON Web Token (JWT), BcryptJS.
- **Database**: MongoDB & Mongoose ORM.

---

## 🔑 Demo Credentials

- **Admin Username**: `admin`
- **Admin Password**: `admin123`

---

## ⚡ Quick Start & Running Locally

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/product-portfolio-full-stack.git
cd product-portfolio-full-stack
```

### 2. Install Dependencies
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 3. Start Backend & Frontend Servers
```bash
# Terminal 1: Start Express REST Backend (Port 5000)
node server/index.js

# Terminal 2: Start React Frontend (Vite Port 5173)
npm run dev
```

---

## 🌐 Live Instagram Credits

- **Developer Profile**: [Javed Khan (@javed_khan_7786)](https://www.instagram.com/javed_khan_7786/)

---

## 📄 License
MIT License &copy; 2026 Javed Khan.
