# Admin Dashboard

Admin Dashboard built with React, TypeScript, and Vite. 

Features:
- Authentication
- User management
- Data tables with pagination
- Form validation
- **No backend required** - All data is mocked and stored in memory

- **TypeScript** - Full type safety throughout the application

## Features

### Authentication
- **Fake Login System**: Simple authentication without a backend
- Password: `admin` works with any username
- Protected routes with automatic redirect
- Session management with logout functionality


## Stack

- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server with HMR
- **React Router DOM** - Client-side routing
- **CSS3** - Custom styling with modern features

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Delmo5/admin-dashboard.git
   cd admin-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173/` (or the port shown in terminal)


## Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build
```
The optimized build output will be in the `dist/` directory, ready to deploy to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

````
npm run preview
````

```
npm run lint
```


## Future Enhancements

Potential features to add:
- [ ] Search and filter functionality
- [ ] Sorting by column
- [ ] Edit user functionality
- [ ] User role permissions
- [ ] Data persistence (LocalStorage or backend API)
- [ ] Dark mode toggle
- [ ] Export to CSV
- [ ] User avatars
- [ ] Charts and analytics

