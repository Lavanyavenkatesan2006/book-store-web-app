import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('users');
    if (saved) return JSON.parse(saved);
    // Seed default admin and a default shopper
    const initialUsers = [
      {
        id: '1',
        name: 'Admin User',
        email: 'admin@bookstore.com',
        password: 'admin123',
        role: 'admin',
        orders: []
      },
      {
        id: '2',
        name: 'Jane Doe',
        email: 'jane@example.com',
        password: 'password123',
        role: 'user',
        orders: [
          {
            id: 'ord-101',
            date: '2026-06-01',
            total: 45.97,
            status: 'Delivered',
            items: [
              { id: '1', title: 'The Whispering Shadows', price: 14.99, quantity: 2 },
              { id: '2', title: 'Chronicles of the Cosmos', price: 15.99, quantity: 1 }
            ]
          }
        ]
      }
    ];
    localStorage.setItem('users', JSON.stringify(initialUsers));
    return initialUsers;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const login = (email, password) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const signup = (name, email, password) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Email already registered' };
    }
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: 'user',
      orders: []
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (name, password) => {
    if (!currentUser) return { success: false, message: 'Not logged in' };
    const updatedUsers = users.map((u) => {
      if (u.id === currentUser.id) {
        return { ...u, name, password };
      }
      return u;
    });
    setUsers(updatedUsers);
    setCurrentUser((prev) => ({ ...prev, name, password }));
    return { success: true };
  };

  const addOrder = (items, total) => {
    if (!currentUser) return null;
    const newOrder = {
      id: `ord-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      total,
      status: 'Processing',
      items
    };
    const updatedUser = {
      ...currentUser,
      orders: [newOrder, ...currentUser.orders]
    };
    const updatedUsers = users.map((u) => (u.id === currentUser.id ? updatedUser : u));
    setUsers(updatedUsers);
    setCurrentUser(updatedUser);
    return newOrder;
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout, updateProfile, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
