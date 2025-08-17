import React, { useState } from "react";
import { useAuth } from "../contexts/Authcontext";
import { useNavigate, Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import Button from "../components/common/Button";

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    nickname: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(form);
      navigate("/"); // entra al dashboard ya logueado
    } catch (err) {
      setError(err?.message || "No fue posible registrarse.");
    } finally {
      setLoading(false);
    }
  };

  const disabled =
    loading ||
    !form.name.trim() ||
    !form.nickname.trim() ||
    !form.email.trim() ||
    !form.password ||
    form.password.length < 6;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-light-background dark:bg-dark-background p-4">
      <div className="absolute top-6 right-6"><ThemeToggle /></div>

      <div className="bg-light-surface dark:bg-dark-surface p-8 rounded-lg shadow-lg max-w-sm w-full border border-light-border dark:border-dark-border">
        <h2 className="text-2xl font-bold text-light-text-base dark:text-dark-primary mb-6 text-center">
          📝 Crear cuenta
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" placeholder="Nombre" className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border" value={form.name} onChange={onChange} />
          <input name="nickname" placeholder="Usuario" className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border" value={form.nickname} onChange={onChange} />
          <input name="email" type="email" placeholder="Correo" className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border" value={form.email} onChange={onChange} />
          <input name="password" type="password" placeholder="Contraseña (mín. 6)" className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border" value={form.password} onChange={onChange} minLength={6} />
          <Button type="submit" disabled={disabled} className="w-full">
            {loading ? "Creando..." : "Registrarme"}
          </Button>
          <p className="text-sm text-center pt-2 text-light-text-muted dark:text-dark-text-muted">
            ¿Ya tienes cuenta?{" "}
            <Link className="text-blue-600 dark:text-blue-400" to="/login">Inicia sesión</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
