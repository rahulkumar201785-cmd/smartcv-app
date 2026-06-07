# 🚀 SmartCV - AI Powered Resume Builder

A full-stack web application for creating professional resumes with AI-powered assistance.

## 📸 Screenshots Features

- ✅ **Hero Landing Page** - Beautiful homepage with social proof, stats, and CTAs
- ✅ **Authentication** - Email/Password + Social Login (GitHub, Google, Microsoft)
- ✅ **Dashboard** - Resume management with stats cards, create/upload options
- ✅ **AI Summary Generator** - Auto-generate professional summaries (Junior/Mid/Senior levels)
- ✅ **Resume Builder** - Full editor with 8 sections:
  - Personal Information (with photo upload)
  - Professional Summary (with AI suggestions)
  - Experience (add/remove/edit)
  - Education (add/remove/edit)
  - Skills (with star ratings)
  - Projects
  - Certifications
  - Languages
- ✅ **4 Templates** - Classic, Modern, Minimal Image, Minimal
- ✅ **Accent Colors** - 8 color options
- ✅ **Live Preview** - Real-time resume preview while editing
- ✅ **Download PDF** - Print to PDF functionality
- ✅ **Template Selector** - Switch templates on the fly
- ✅ **Upload Resume** - Import existing resume modal
- ✅ **Responsive Design** - Mobile-friendly UI

## 🛠 Tech Stack

### Frontend
- React 19 + Vite
- React Router DOM v7
- Tailwind CSS 3.4
- Framer Motion (animations)
- Lucide React (icons)
- React Hook Form + Zod (forms)
- html2pdf.js (PDF generation)

### Backend
- Node.js + Express.js
- MySQL2 (database)
- JWT Authentication
- bcryptjs (password hashing)
- express-validator (validation)
- Helmet + CORS + Morgan (security & logging)

## 📁 Project Structure

```
smartcv-app/
├── frontend/                 # React Frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── ResumePreview.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── BuilderPage.jsx
│   │   │   ├── PreviewPage.jsx
│   │   │   └── TemplatesPage.jsx
│   │   ├── context/         # React Context
│   │   │   ├── AuthContext.jsx
│   │   │   └── ResumeContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
├── backend/                  # Node.js Backend
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── middleware/
│   │   │   └── auth.middleware.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── resume.routes.js
│   │   │   └── user.routes.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
└── database/
    └── schema.sql            # MySQL database schema
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ 
- MySQL 8.0+

### Step 1: Setup Database
```bash
# Login to MySQL
mysql -u root -p

# Run the schema
source database/schema.sql
```

### Step 2: Setup Backend
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your database credentials

# Start server
npm run dev
# Server runs on http://localhost:5000
```

### Step 3: Setup Frontend
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend runs on http://localhost:3000
```

## 🔧 Environment Variables (.env)

```env
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smartcv_db
DB_PORT=3306

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

## 📱 Features Detail

### 1. Landing Page
- Animated hero section with gradient background
- Social proof (avatars, star ratings, user count)
- Feature highlights with icons
- How it works section
- CTA sections

### 2. Authentication
- Email/password login & registration
- Social login (GitHub, Google, Microsoft)
- JWT token-based auth
- Protected routes

### 3. Dashboard
- Stats cards (total resumes, views, downloads, rating)
- Create Resume card
- Upload Existing card
- Resume list with edit/preview/delete actions

### 4. Resume Builder
- Tab-based section navigation
- AI-powered summary generation (3 levels)
- Star rating for skills
- Photo upload with preview
- Live real-time preview
- Template & accent color switcher
- Save & Download buttons

### 5. Templates
- **Classic**: Centered header, traditional layout
- **Modern**: Left-aligned, color accents
- **Minimal Image**: Profile photo integration
- **Minimal**: Ultra-clean, content-focused

## 🎨 Color System
- Primary: Emerald (#10b981)
- Accents: Purple, Blue, Pink
- Neutral: Gray scale
- Template colors: 8 options

## 🔒 Security
- Password hashing with bcrypt
- JWT authentication
- Helmet.js headers
- CORS protection
- Input validation

## 📄 License
MIT License - feel free to use for personal or commercial projects.

---
Built with ❤️ using React, Node.js, and MySQL
