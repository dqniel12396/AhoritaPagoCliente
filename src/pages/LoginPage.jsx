// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/Authcontext";
import ThemeToggle from "../components/ThemeToggle";
import Button from "../components/common/Button";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      navigate("/"); // entra al dashboard (ProtectedRoute)
    } catch (err) {
      const msg =
        err?.message?.includes("Failed to fetch")
          ? "No se pudo contactar la API. Intenta de nuevo en unos segundos."
          : err?.message || "Credenciales inválidas.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const disabled =
    loading || !form.email.trim() || !form.password || form.password.length < 6;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-light-background dark:bg-dark-background p-4">
      <div className="absolute top-6 right-6"><ThemeToggle /></div>

      <div className="bg-light-surface dark:bg-dark-surface p-8 rounded-lg shadow-lg max-w-sm w-full border border-light-border dark:border-dark-border">
        <h2 className="text-2xl font-bold text-light-text-base dark:text-dark-primary mb-6 text-center">
          🔐 Iniciar sesión
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm text-light-text-muted dark:text-dark-text-muted">
              Correo electrónico
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="tucorreo@ejemplo.com"
              className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-light-text-muted dark:text-dark-text-muted">
              Contraseña
            </label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              placeholder="••••••••"
              className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
              autoComplete="current-password"
              required
              minLength={6}
            />
          </div>

          <Button type="submit" disabled={disabled} className="w-full">
            {loading ? "Ingresando..." : "Entrar"}
          </Button>

          <p className="text-sm text-center pt-2 text-light-text-muted dark:text-dark-text-muted">
            ¿No tienes cuenta?{" "}
            <Link className="text-blue-600 dark:text-blue-400" to="/register">
              Regístrate
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
