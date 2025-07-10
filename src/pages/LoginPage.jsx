// src/pages/LoginPage.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../contexts/Authcontext';
import ThemeToggle from '../components/ThemeToggle';
import Button from "../components/common/Button";
// import NeonButton from "../components/common/NeonButton"; // <-- 1. IMPORTACIÓN ELIMINADA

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

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Credenciales incorrectas. Por favor, inténtalo de nuevo.");
      console.error("Error al iniciar sesión:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <div className="bg-surface p-8 rounded-lg shadow-lg max-w-md w-full border border-border-color">
        <h2 className="text-2xl font-bold text-primary mb-4 text-center">
          🔐 Iniciar Sesión
        </h2>
        
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-500 p-3 rounded-md text-center text-sm mb-4">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="email"
            placeholder="Correo Electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="w-full p-3 border border-border-color rounded bg-background text-text-base placeholder-text-muted focus:ring-2 focus:ring-primary focus:outline-none disabled:opacity-50"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="w-full p-3 border border-border-color rounded bg-background text-text-base placeholder-text-muted focus:ring-2 focus:ring-primary focus:outline-none disabled:opacity-50"
            required
          />
          <div className="pt-2">
            {/* --- 2. BOTÓN REEMPLAZADO --- */}
            <Button 
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 font-bold text-white bg-accent rounded-lg transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </Button>
            {/* --------------------------- */}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;