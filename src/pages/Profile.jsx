import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, LogOut, Package, Shield, Calendar, DollarSign, CheckCircle2 } from 'lucide-react';

const Profile = ({ onNavigate }) => {
  const { currentUser, logout, updateProfile } = useAuth();
  
  const [name, setName] = useState(currentUser ? currentUser.name : '');
  const [password, setPassword] = useState(currentUser ? currentUser.password : '');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!currentUser) {
    return (
      <div className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>You must be signed in to view your profile.</p>
        <button className="btn btn-primary" onClick={() => onNavigate('login')}>
          Sign In
        </button>
      </div>
    );
  }

  const handleUpdate = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    const res = updateProfile(name, password);
    if (res.success) {
      setSuccessMsg('Profile updated successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } else {
      setErrorMsg(res.message || 'Failed to update profile.');
    }
  };

  const handleLogout = () => {
    logout();
    onNavigate('home');
  };

  return (
    <div className="profile-page animate-fade-in">
      <div className="profile-grid">
        {/* Left Column: Profile Card & Edit Details */}
        <div className="profile-sidebar">
          <div className="profile-info-card">
            <div className="profile-avatar-large">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="profile-name">{currentUser.name}</h2>
            <p className="profile-email">{currentUser.email}</p>
            <div className="profile-role-tag">
              {currentUser.role === 'admin' ? (
                <span className="badge badge-admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Shield size={12} /> Admin Access
                </span>
              ) : (
                <span className="badge badge-shopper">Shopper Member</span>
              )}
            </div>

            <button className="btn btn-secondary logout-btn" onClick={handleLogout}>
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>

          <div className="profile-edit-card">
            <h3>Update Profile Settings</h3>
            
            {successMsg && <div className="alert alert-success">{successMsg}</div>}
            {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

            <form onSubmit={handleUpdate} className="profile-form">
              <div className="form-group">
                <label htmlFor="profile-name">Full Name</label>
                <input
                  type="text"
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="profile-password">Password</label>
                <input
                  type="password"
                  id="profile-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Save Profile Changes
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Order History */}
        <div className="profile-orders-container">
          <div className="orders-header">
            <Package size={22} className="orders-header-icon" />
            <h2>Order History</h2>
          </div>

          {currentUser.orders && currentUser.orders.length > 0 ? (
            <div className="orders-list">
              {currentUser.orders.map((order) => (
                <div key={order.id} className="order-card animate-fade-in">
                  <div className="order-card-header">
                    <div className="order-meta-info">
                      <span className="order-id">#{order.id}</span>
                      <span className="order-meta-item">
                        <Calendar size={12} />
                        <span>{order.date}</span>
                      </span>
                      <span className="order-meta-item">
                        <DollarSign size={12} />
                        <strong>${order.total.toFixed(2)}</strong>
                      </span>
                    </div>
                    <span className={`order-status-badge ${order.status.toLowerCase()}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={12} />
                      <span>{order.status}</span>
                    </span>
                  </div>

                  <div className="order-items-grid">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="order-item-row">
                        <span className="order-item-title">{item.title}</span>
                        <span className="order-item-details-label">
                          ${item.price.toFixed(2)} x {item.quantity}
                        </span>
                        <span className="order-item-subtotal">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-orders-state">
              <p>You haven't placed any orders yet.</p>
              <button className="btn btn-primary" onClick={() => onNavigate('home')}>
                Shop Our Collection
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
