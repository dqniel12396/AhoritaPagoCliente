import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../contexts/Authcontext';
import ThemeToggle from '../components/ThemeToggle';
import Button from "../components/common/Button";
import { USERS } from "../data/mockData";

const LoginPage = () => {
  const [selectedUser, setSelectedUser] = useState('user_daniel'); // Usuario por defecto
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(selectedUser);
    navigate('/resumen');
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-light-background dark:bg-dark-background p-4">
      <div className="absolute top-6 right-6"><ThemeToggle /></div>
      <div className="bg-light-surface dark:bg-dark-surface p-8 rounded-lg shadow-lg max-w-sm w-full border border-light-border dark:border-dark-border">
        <h2 className="text-2xl font-bold text-light-text-base dark:text-dark-primary mb-6 text-center">
          🎭 Seleccionar Usuario 🎭
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="user-select" className="block mb-2 text-sm font-medium text-light-text-muted dark:text-dark-text-muted">
              ¿Quién eres?
            </label>
            <select
              id="user-select"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
            >
              {Object.values(USERS).map(user => (
                <option key={user.id} value={user.id}>{user.nombre}</option>
              ))}
            </select>
          </div>
          <div className="pt-2">
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Ingresando..." : "Entrar como " + USERS[selectedUser].nombre}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;