# 🚀 Product Portfolio Full-Stack (Bootstrap UI + JWT Role-Based Auth)

> **Created & Designed by Javed Khan**  
> 📸 Instagram: [@javed_khan_7786](https://www.instagram.com/javed_khan_7786/)  
> 🏷️ Git Tags: `product-portfolio-frontend` (Initial Frontend Snapshot) | `product-portfolio-full-stack` (Complete Full-Stack Release)

---

## 🌟 Key Highlights & Architecture

### 🎨 Preserved Original UI Layout & Colors
- **Bootstrap 4 Design System**: Retains 100% of the site's original Bootstrap navigation (`navbar-dark bg-dark`), amber accents (`text-warning`), layout grids, and original pages (`Home`, `Skills`, `Projects`, `Team`, `Contact`).
- **No Unintended UI Changes**: Preserves the original design aesthetic while integrating full-stack backend capabilities underneath.

### 🔑 Hidden Admin Login & Role-Based JWT Authentication
- **Hidden Admin Login Page (`/login`)**: Built with **Formik & Yup**, allowing admins to authenticate securely.
- **Default Admin Credentials**:
  - **Username**: `admin`
  - **Password**: `admin123`
- **JWT Authorization**: Admin operations (`POST /api/products` with Multer upload, `DELETE /api/products`, `PUT /api/inquiries/:id`) are strictly protected by Express `requireAdmin` JWT middleware (`Authorization: Bearer <token>`).

---

## 🛠️ Full-Stack Technology Stack

### Backend Engine (`server/`)
1. **Node.js & Express REST Server**: Port `5000`.
2. **Mongoose Schemas**:
   - `User.js`: Admin & user account schema (`username`, `password` hashed with `bcryptjs`, `role`).
   - `Product.js`: Product model schema (`name`, `subtitle`, `category`, `price`, `description`, `imageUrl`, `tags`, `features`, `stock`, `rating`, `instagramLink`).
   - `Inquiry.js`: Client inquiry model schema (`name`, `email`, `subject`, `message`, `status`, `createdAt`).
3. **Multer File Upload (`server/middleware/multer.js`)**: Disk storage saving product photos to `server/uploads/` with MIME type filter.
4. **Joi Payload Validation (`server/middleware/validate.js`)**: Middlewares validating login payload (`loginJoiSchema`), product upload (`productJoiSchema`), and client contact form (`inquiryJoiSchema`).

### Frontend Engine (`src/`)
1. **React 19 & TypeScript**: Typed components and routes.
2. **Formik & Yup**: Form state management & validation for Contact form, Login page, and Admin Multer Upload modal.
3. **Bootstrap 4 & FontAwesome**: Original styling system with Instagram link (`https://www.instagram.com/javed_khan_7786/`).

---

## ⚡ Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Express Server
```bash
npm run server
# Running on http://localhost:5000
```

### 3. Run React Frontend
```bash
npm run dev
# Running on http://localhost:5173
```

---

## 🔗 API Endpoint Reference

| Method | Endpoint | Access | Validation / Middleware |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Public | **Joi Validation** -> **Bcrypt** -> Issues **JWT Token** |
| `GET` | `/api/health` | Public | System Healthcheck |
| `GET` | `/api/products` | Public | Mongoose Products List |
| `POST` | `/api/products` | **Admin JWT** | **RequireAdmin JWT** + **Multer Upload** + **Joi Validation** |
| `DELETE` | `/api/products/:id` | **Admin JWT** | **RequireAdmin JWT** |
| `POST` | `/api/inquiries` | Public | **Joi Validation Middleware** |
| `GET` | `/api/inquiries` | **Admin JWT** | **RequireAdmin JWT** |
| `PUT` | `/api/inquiries/:id` | **Admin JWT** | **RequireAdmin JWT** (Status Update) |

---

## 📸 Instagram Profile
Javed Khan Instagram:  
👉 [https://www.instagram.com/javed_khan_7786/](https://www.instagram.com/javed_khan_7786/)
