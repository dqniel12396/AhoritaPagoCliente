import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../contexts/Authcontext';
import ThemeToggle from '../components/ThemeToggle';
import Button from "../components/common/Button";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      navigate('/resumen'); 
    } catch (err) {
      setError("Ocurrió un error. Inténtalo de nuevo.");
      setLoading(false);
    }
  };

  return (
    // CAMBIO AQUÍ: Fondo gris claro para modo claro y el fondo oscuro para dark mode
    <div className="relative min-h-screen flex items-center justify-center bg-light-background dark:bg-dark-background p-4">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>
      
      {/* El resto del componente no necesita cambios */}
      <div className="bg-light-surface dark:bg-dark-surface p-8 rounded-lg shadow-lg max-w-md w-full border border-light-border dark:border-dark-border">
        <h2 className="text-2xl font-bold text-light-text-base dark:text-dark-primary mb-4 text-center">
          🔐 Iniciar Sesión
        </h2>
        {/* ... (resto del form) ... */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="email"
            placeholder="Correo (cualquiera)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
          />
          <input
            type="password"
            placeholder="Contraseña (cualquiera)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
          />
          <div className="pt-2">
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Ingresando..." : "Ingresar"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;