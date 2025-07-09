import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-background dark:bg-darkBackground text-text dark:text-darkText p-6 border-r shadow-md bg-[var(--color-background)] dark:bg-[var(--color-dark-background)] text-[var(--color-text)] dark:text-[var(--color-dark-text)]">
      <h2 className="text-2xl font-bold text-primary dark:text-darkText mb-6 text-center">
        🌟 Mi Banco
      </h2>
      <nav className="flex flex-col space-y-4">
        <Link to="/perfil" className="button-modern text-center">Perfil</Link>
        <Link to="/grupos" className="button-modern text-center">Grupos</Link>
        <Link to="/deudas" className="button-modern text-center">Deudas</Link>
        <Link to="/resumen" className="button-modern text-center">Resumen</Link>
        <Link to="/historial" className="button-modern text-center">Historial</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
