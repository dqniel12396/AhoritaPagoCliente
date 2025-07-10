// src/contexts/Authcontext.jsx

// PASO 1: Importa 'useContext'
import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

// PASO 2: Crea y exporta el hook 'useAuth'
export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // PASO 3: Convierte 'login' en una función asíncrona que devuelve una promesa
  const login = async (email, password) => {
    // Simulación de una llamada a la API
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'test@example.com' && password === '123456') {
          const fakeUser = {
            nombre: 'Juan Pérez',
            email,
            photo: 'https://via.placeholder.com/150', // Foto de ejemplo
            saldoFavor: 100,
            debe: 50,
          };
          setUser(fakeUser);
          localStorage.setItem('user', JSON.stringify(fakeUser));
          // Ya no usamos navigate aquí, el componente se encargará de eso
          resolve(fakeUser); // Resuelve la promesa si el login es exitoso
        } else {
          reject(new Error('Credenciales incorrectas')); // Rechaza la promesa si falla
        }
      }, 1000); // Simula un retraso de red de 1 segundo
    });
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