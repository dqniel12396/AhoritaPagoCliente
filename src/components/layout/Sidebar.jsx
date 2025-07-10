import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/Authcontext';
import { Home, User, Users, List, History } from 'lucide-react'; // Iconos para móvil

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(navigate);
  };

  if (!user) return null;

  const NavLinks = () => (
    <>
      <NavLink to="/resumen" className={getLinkClass}>
        <Home className="md:mr-3" /> <span className="hidden md:inline">Resumen</span>
      </NavLink>
      <NavLink to="/perfil" className={getLinkClass}>
        <User className="md:mr-3" /> <span className="hidden md:inline">Perfil</span>
      </NavLink>
      <NavLink to="/grupos" className={getLinkClass}>
        <Users className="md:mr-3" /> <span className="hidden md:inline">Grupos</span>
      </NavLink>
      <NavLink to="/deudas" className={getLinkClass}>
        <List className="md:mr-3" /> <span className="hidden md:inline">Deudas</span>
      </NavLink>
      <NavLink to="/historial" className={getLinkClass}>
        <History className="md:mr-3" /> <span className="hidden md:inline">Historial</span>
      </NavLink>
    </>
  );

  const getLinkClass = ({ isActive }) => {
    const baseClasses = "flex items-center justify-center md:justify-start px-4 py-3 rounded-lg transition-colors duration-200";
    const activeClasses = "bg-primary text-red shadow-md hover:bg-primary/80 dark:hover:bg-primary/90";
    const inactiveClasses = "hover:bg-primary/10";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (
    <>
      {/* --- VISTA DESKTOP: Barra Lateral --- */}
      <aside className="hidden md:flex md:w-64 bg-surface text-text-base p-4 flex-col shrink-0 border-r border-border-color">
        <div className="text-center mb-6">
          <img src={user.photo} alt="Perfil" className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary/50" />
          <div className="bg-red-500/10 text-red-500 dark:bg-red-500/20 dark:text-red-400 p-2 rounded-lg mb-2 text-sm">
            <span className="font-bold">- Debo:</span> ${user.debe.toFixed(2)}
          </div>
          <div className="bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 p-2 rounded-lg text-sm">
            <span className="font-bold">+ Me deben:</span> ${user.saldoFavor.toFixed(2)}
          </div>
        </div>
        <nav className="flex flex-col space-y-2 flex-grow">
          <NavLinks />
        </nav>
        <div className="mt-6">
          <button onClick={handleLogout} className="w-full text-center flex items-center justify-center px-4 py-3 rounded-lg bg-red-200 dark:bg-red-500 hover:bg-red-400  transition-colors">
            Salir
          </button>
        </div>
      </aside>

      {/* --- VISTA MÓVIL: Barra Inferior --- */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border-color flex justify-around p-1 z-50">
        <NavLinks />
      </nav>
    </>
  );
};

export default Sidebar;