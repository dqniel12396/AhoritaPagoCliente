import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Inicia en true para comprobar la sesión

  // Este efecto se ejecuta UNA SOLA VEZ al cargar la app
  useEffect(() => {
    const storedUser = localStorage.getItem('cyberbank_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    // Después de comprobar, terminamos de cargar
    setLoading(false); 
  }, []);

  // La función de login ahora es más simple
  const login = async (email, password) => {
    // Simulamos la llamada al backend
    return new Promise((resolve) => {
      setTimeout(() => {
        const fakeUser = {
          nombre: "Usuario Verificado",
          email: email || "test@cyberbank.io",
          photo: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=verified`,
          saldoFavor: 150.75,
          debe: 45.50,
        };
        
        // 1. Guardamos en localStorage
        localStorage.setItem('cyberbank_user', JSON.stringify(fakeUser));
        // 2. Actualizamos el estado del usuario
        setUser(fakeUser);
        
        resolve(); // La promesa se resuelve, indicando que el login fue exitoso
      }, 1000);
    });
  };

  const logout = (navigate) => {
    setUser(null);
    localStorage.removeItem('cyberbank_user');
    navigate('/login'); // Navegamos al login
  };

  const value = { user, login, logout, isAuthenticated: !!user, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};