import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Crear el Contexto
const ThemeContext = createContext();

// 2. Crear el Proveedor del Contexto
export const ThemeProvider = ({ children }) => {
  // Estado para guardar el tema actual. Lee de localStorage o del sistema operativo.
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    // Si no hay tema guardado, respeta la preferencia del sistema operativo
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Efecto que se ejecuta cuando el tema cambia
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Elimina la clase anterior y añade la nueva
    root.classList.remove('light', 'dark');
    root.classList.add(theme);

    // Guarda la preferencia en localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Función para cambiar el tema
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // 3. Provee el estado y la función a los componentes hijos
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 4. Hook personalizado para usar el contexto fácilmente
export const useTheme = () => {
  return useContext(ThemeContext);
};