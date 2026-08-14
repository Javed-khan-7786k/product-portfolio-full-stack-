# 🚀 Product Portfolio Full-Stack (Admin & Client Version)

> **Created & Designed by Javed Khan**  
> 📸 Instagram: [@javed_khan_7786](https://www.instagram.com/javed_khan_7786/)  
> 🏷️ Git Tags: `product-portfolio-frontend` (Initial Old Frontend Snapshot) | `product-portfolio-full-stack` (Complete Full-Stack Application)

---

## 🌟 Overview

A modern, production-grade **Full-Stack Product Portfolio Application** featuring dual **Client Storefront** and **Admin Management Console** versions. 

Built with a **Node.js/Express** REST API backend powered by **Mongoose Schemas**, **Multer Disk File Uploads**, **Joi Validation Middleware**, and a **React + Formik** glassmorphic frontend UI.

---

## 🛠️ Technology Stack Breakdown

### Backend Services (`server/`)
1. **Node.js & Express**: High-performance HTTP REST API server running on port `5000`.
2. **Mongoose Schemas**:
   - `Product.js`: Product model (`name`, `subtitle`, `category`, `price`, `description`, `imageUrl`, `tags`, `features`, `stock`, `rating`, `instagramLink`).
   - `Inquiry.js`: Customer inquiry model (`name`, `email`, `subject`, `message`, `status`, `createdAt`).
3. **Multer File Upload (`server/middleware/multer.js`)**: Disk storage engine saving uploaded product photos to `server/uploads/` with MIME type filtering (JPEG, PNG, WEBP).
4. **Joi Validation Middleware (`server/middleware/validate.js`)**: Robust payload validation for product creation (`productJoiSchema`) and customer inquiries (`inquiryJoiSchema`).

### Frontend Application (`src/`)
1. **React 19 & TypeScript**: Component-driven SPA with strict type safety.
2. **Formik & Yup**: Form state management and schema validation for:
   - Client Inquiry & Project Request Form.
   - Admin Product Creation Modal with **Multer Image File Picker**.
3. **Glassmorphism CSS Design**: Custom dark-mode theme featuring neon gradients, animated cards, backdrop blurs, and responsive tables.
4. **Instagram Profile Integration**: Direct media links and creator cards connecting to [@javed_khan_7786](https://www.instagram.com/javed_khan_7786/).

---

## 💻 Dual Interface Modes

### 🛒 Client Version (Visitor Showcase)
- **Hero Banner**: Highlights creator profile card for Javed Khan with avatar and Instagram link (`@javed_khan_7786`).
- **Product Catalog**: Category filtering (Tech, UI/UX Design, Smart Devices, Accessories, Software), search bar, and rating indicators.
- **Interactive Details Modal**: High-res gallery preview, spec sheet, inventory stock count, and direct inquiry trigger.
- **Formik Project Request Form**: Client contact form validated with Formik + Yup on frontend and Joi on Express backend.

### 🛡️ Admin Version (Management Console)
- **Analytics Overview**: Live metrics for Total Products, Active Categories, Inquiries Received, and Inventory Value ($).
- **Product Directory Table**: View all products, search, stock levels, and delete products.
- **Multer Product Upload Modal**: Powered by Formik, allows admins to upload product photos directly from local disk to the server's `uploads/` directory.
- **Inquiries Inbox**: Manage client inquiries and update response status (`New`, `In Progress`, `Resolved`).

---

## ⚡ Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Express Backend Server
```bash
npm run server
# Server will launch on http://localhost:5000
# Uploaded files served statically at http://localhost:5000/uploads
```

### 3. Run Frontend Development App
```bash
npm run dev
# React Vite App will launch on http://localhost:5173
```

---

## 🔗 API Endpoint Reference

| Method | Endpoint | Description | Validation / Middleware |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Server & Database Healthcheck | Public |
| `GET` | `/api/products` | Fetch all products | Mongoose / Fallback |
| `POST` | `/api/products` | Create product + file upload | **Multer Upload** + **Joi Validation** |
| `PUT` | `/api/products/:id` | Update product details | Multer Upload |
| `DELETE` | `/api/products/:id` | Delete product | Mongoose |
| `GET` | `/api/inquiries` | List customer inquiries | Public / Admin |
| `POST` | `/api/inquiries` | Submit client inquiry | **Joi Validation Middleware** |

---

## 📸 Instagram Profile
Check out Javed Khan on Instagram:  
👉 [https://www.instagram.com/javed_khan_7786/](https://www.instagram.com/javed_khan_7786/)
