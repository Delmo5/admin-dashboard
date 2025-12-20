import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import UserTable from '../components/UserTable';
import UserForm from '../components/UserForm';
import { mockUsers } from '../data/mockData';
import type { User, FormData } from '../types';
import '../styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [showForm, setShowForm] = useState(false);

  const handleAddUser = (formData: FormData) => {
    const newUser: User = {
      id: users.length + 1,
      ...formData,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers([newUser, ...users]);
    setShowForm(false);
  };

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">
          <h2>📊 Admin Dashboard</h2>
        </div>
        <div className="navbar-menu">
          <span className="user-info">Welcome, {user?.username}!</span>
          <button onClick={logout} className="btn-secondary">
            Logout
          </button>
        </div>
      </nav>

      <main className="main-content">
        <div className="content-header">
          <h1>User Management</h1>
          <button 
            onClick={() => setShowForm(!showForm)} 
            className="btn-primary"
          >
            {showForm ? 'Cancel' : '+ Add User'}
          </button>
        </div>

        {showForm && (
          <div className="form-container">
            <UserForm onSubmit={handleAddUser} />
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-value">{users.length}</p>
          </div>
          <div className="stat-card">
            <h3>Active Users</h3>
            <p className="stat-value">{users.filter(u => u.status === 'active').length}</p>
          </div>
          <div className="stat-card">
            <h3>Inactive Users</h3>
            <p className="stat-value">{users.filter(u => u.status === 'inactive').length}</p>
          </div>
        </div>

        <UserTable users={users} onDelete={handleDeleteUser} />
      </main>
    </div>
  );
};

export default Dashboard;
