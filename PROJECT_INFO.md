# Admin Dashboard UI

A modern, responsive Admin Dashboard built with React, TypeScript, and Vite. Features include authentication, user management, data tables with pagination, and form validation.

## 🚀 Features

### ✅ Authentication
- **Fake Login System**: Use any username with password `admin` to login
- Protected routes - dashboard only accessible after login
- Session management with logout functionality

### 📊 Dashboard
- Clean, modern UI with responsive design
- Statistics cards showing user metrics
- Navigation bar with user info

### 📋 User Table with Pagination
- Display users in a paginated table (5 users per page)
- Navigate through pages with Previous/Next buttons
- Page number selection
- Shows current page info (e.g., "Showing 1 to 5 of 12 users")
- Delete functionality for each user

### 📝 Form with Validation
- Add new users with a validated form
- **Required fields**: Name, Email, Role
- **Validation rules**:
  - Name: minimum 3 characters
  - Email: valid email format
  - Role: must select from dropdown (Admin, Editor, Viewer)
- Real-time error messages
- Field validation on blur
- Status selection (Active/Inactive)

### 🎨 Styling
- Gradient backgrounds
- Smooth transitions and hover effects
- Color-coded badges for roles and statuses
- Responsive layout
- Clean, professional design

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **CSS3** - Styling with modern features

## 🔐 Login Credentials

Use **any username** with the password: **`admin`**

Example:
- Username: `john`
- Password: `admin`

## 📦 Getting Started

The development server is already running at: `http://localhost:5173/`

To restart the server:
```bash
npm run dev
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ProtectedRoute.tsx    # Route guard for authentication
│   ├── UserForm.tsx           # Form with validation
│   └── UserTable.tsx          # Table with pagination
├── context/
│   └── AuthContext.tsx        # Authentication state management
├── data/
│   └── mockData.ts            # Mock user data (12 users)
├── pages/
│   ├── Dashboard.tsx          # Main dashboard page
│   └── Login.tsx              # Login page
├── styles/
│   ├── Dashboard.css
│   ├── Login.css
│   ├── UserForm.css
│   └── UserTable.css
├── types/
│   └── index.ts               # TypeScript interfaces
├── App.tsx                    # Main app with routing
└── main.tsx                   # Entry point
```

## 🎯 Usage Guide

### 1. Login
- Navigate to `http://localhost:5173/`
- Enter any username and password `admin`
- Click "Sign In"

### 2. Dashboard Overview
- View user statistics (Total, Active, Inactive users)
- Browse users in the paginated table
- Use pagination controls to navigate
- Click 🗑️ to delete a user

### 3. Add New User
- Click "+ Add User" button
- Fill in the form with validation:
  - **Name**: minimum 3 characters (required)
  - **Email**: valid email format (required)
  - **Role**: select Admin/Editor/Viewer (required)
  - **Status**: Active or Inactive
- Click "Add User" to submit
- New user appears at the top of the table

### 4. Form Validation
- Red borders indicate invalid fields
- Error messages appear below fields
- Validation triggers on blur and submit
- All required fields must be valid to submit

### 5. Logout
- Click "Logout" button in the navbar
- Returns to login page

## 🎨 Features Showcase

### Mock Data
- 12 pre-loaded users with various roles and statuses
- Data persists during session (resets on refresh)
- Easy to add/delete users

### Pagination
- 5 users per page
- Previous/Next navigation
- Direct page selection
- Disabled states at boundaries
- Shows current range (e.g., "Showing 1 to 5 of 12")

### Responsive Design
- Works on desktop and tablet
- Clean, modern aesthetic
- Gradient accent colors
- Smooth animations

## 📝 Notes

- **No backend required** - all data is mocked
- Data resets on page refresh
- Perfect for demos and prototyping
- Easy to integrate with real APIs

## 🚀 Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

---

## 🎉 You're All Set!

Visit **http://localhost:5173/** and login with any username and password `admin` to start exploring the dashboard!
