import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './Authcontext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Si NO estamos cargando y NO estamos autenticados, redirigimos al login
    if (!loading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, loading, navigate]); // Se ejecuta si alguno de estos valores cambia

  // Mientras se determina el estado de autenticación, mostramos un mensaje
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-primary text-xl">Verificando sesión...</p>
      </div>
    );
  }

  // Si está autenticado, mostramos el contenido protegido (el Dashboard)
  return isAuthenticated ? children : null; // No renderiza nada si no está autenticado (ya que será redirigido)
};

export default ProtectedRoute;