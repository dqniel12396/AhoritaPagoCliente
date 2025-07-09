import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from '../components/ThemeToggle';
import NeonButton from "../components/common/NeonButton";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "test@example.com" && password === "123456") {
      localStorage.setItem("user", JSON.stringify({ email }));
      navigate("/");
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)] dark:bg-[var(--color-dark-background)] text-[var(--color-text)] dark:text-[var(--color-dark-text)]">
  <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg max-w-md w-full">
    <ThemeToggle />
    <h2 className="text-2xl font-bold text-primary dark:text-darkText mb-6 text-center">
      🔐 Iniciar Sesión
    </h2>
    
    <form onSubmit={handleLogin} className="space-y-4">
      <input
        type="email"
        placeholder="Correo Electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="placeholder-gray-500 dark:placeholder-gray-400 w-full p-3 border border-gray-300 dark:border-gray-600 rounded bg-[var(--color-background)] dark:bg-gray-800 text-[var(--color-text)] dark:text-[var(--color-dark-text)]"
        required
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="placeholder-gray-500 dark:placeholder-gray-400 w-full p-3 border border-gray-300 dark:border-gray-600 rounded bg-[var(--color-background)] dark:bg-gray-800 text-[var(--color-text)] dark:text-[var(--color-dark-text)]"
        required
      />
      {/* <button type="submit" className="button-modern w-full">
        Ingresar
      </button> */}
      <NeonButton type="submit" className="button-modern w-full">
      Ingresar
    </NeonButton>
    </form>
  </div>
</div>

  );
};

export default Login;
