import React, { createContext, useState, useContext, useEffect } from 'react';
import { USERS } from '../data/mockData';

export const AuthContext = createContext({
  user: null,
  isAuthLoading: true,
  isAuthenticated: false,
  login: async () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setAuthLoading] = useState(true);

  // Ya no necesitamos el useEffect que calculaba el balance aquí.
  // Lo hemos eliminado por completo.

  const login = async (userId) => {
    setAuthLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const selectedUser = USERS[userId];
        if (selectedUser) {
          localStorage.setItem('ahoritapago_user', JSON.stringify(selectedUser));
          // Seteamos el usuario SIN los totales. Los totales se calcularán en el Sidebar.
          setUser({ id: selectedUser.id, nombre: selectedUser.nombre, email: selectedUser.email, photo: selectedUser.photo });
        }
        setAuthLoading(false);
        resolve();
      }, 500);
    });
  };

  const logout = (navigate) => {
    localStorage.removeItem('ahoritapago_user');
    setUser(null);
    navigate('/login');
  };

  const value = { user, login, logout, isAuthLoading, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};