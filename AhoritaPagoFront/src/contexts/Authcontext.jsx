import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = (email, password) => {
    if (email === 'test@example.com' && password === '123456') {
      const fakeUser = {
        nombre: 'Juan Pérez',
        email,
        photo: 'https://via.placeholder.com/150',
        saldoFavor: 100,
        debe: 50,
      };
      setUser(fakeUser);
      localStorage.setItem('user', JSON.stringify(fakeUser));
      navigate('/');
    } else {
      alert('Credenciales incorrectas');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
