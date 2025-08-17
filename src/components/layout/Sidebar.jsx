// src/components/layout/Sidebar.jsx (ajusta la ruta si la tuya es distinta)
import React, { useMemo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/Authcontext';
import { Home, User, Users, List, History, Bell } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Totales desde la API de perfil (/api/user)
  const totals = useMemo(() => ({
    debe: Number(user?.owe ?? 0),     // lo que yo debo
    meDeben: Number(user?.owes ?? 0), // lo que me deben
  }), [user]);

  // Cuando tengas endpoint real de notificaciones, cámbialo aquí
  const unreadNotifications = 0;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const getLinkClass = ({ isActive }) => {
    const base = "flex items-center justify-center md:justify-start px-4 py-3 rounded-lg transition-colors duration-200";
    const active = "bg-light-primary dark:bg-dark-primary text-white dark:text-dark-background shadow-md";
    const inactive = "hover:bg-light-primary/10 dark:hover:bg-dark-primary/20";
    return `${base} ${isActive ? active : inactive}`;
  };

  const NavLinks = () => (
    <>
      <NavLink to="/resumen" className={getLinkClass}>
        <Home className="md:mr-3" />
        <span className="hidden md:inline">Resumen</span>
      </NavLink>
      <NavLink to="/perfil" className={getLinkClass}>
        <User className="md:mr-3" />
        <span className="hidden md:inline">Perfil</span>
      </NavLink>
      <NavLink to="/grupos" className={getLinkClass}>
        <Users className="md:mr-3" />
        <span className="hidden md:inline">Grupos</span>
      </NavLink>
      <NavLink to="/deudas" className={getLinkClass}>
        <List className="md:mr-3" />
        <span className="hidden md:inline">Deudas</span>
      </NavLink>
      <NavLink to="/historial" className={getLinkClass}>
        <History className="md:mr-3" />
        <span className="hidden md:inline">Historial</span>
      </NavLink>
      <NavLink to="/notificaciones" className={getLinkClass}>
        <div className="relative">
          <Bell className="md:mr-3" />
          {unreadNotifications > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {unreadNotifications}
            </span>
          )}
        </div>
        <span className="hidden md:inline">Notificaciones</span>
      </NavLink>
    </>
  );

  // Avatar simple (si no hay foto)
  const avatarUrl = user?.photoURL || user?.photo || '';
  const initials =
    (user?.name || user?.nombre || user?.email || '?')
      .split(' ')
      .map(s => s[0]?.toUpperCase())
      .slice(0, 2)
      .join('') || '?';

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex md:w-64 bg-light-surface dark:bg-dark-surface text-light-text-base dark:text-dark-text-base p-4 flex-col shrink-0 border-r border-light-border dark:border-dark-border">
        <div className="text-center mb-6">
          <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-light-primary/50 dark:border-dark-primary/50 overflow-hidden flex items-center justify-center bg-black/10 dark:bg-white/10">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Perfil" className="w-full h-full object-cover" />
            ) : (
              <span className="text-lg opacity-70">{initials}</span>
            )}
          </div>

          <div className="bg-red-500/10 text-red-500 dark:bg-red-500/20 dark:text-red-400 p-2 rounded-lg mb-2 text-sm">
            <span className="font-bold">- Debo:</span> ${totals.debe.toFixed(2)}
          </div>
          <div className="bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 p-2 rounded-lg text-sm">
            <span className="font-bold">+ Me deben:</span> ${totals.meDeben.toFixed(2)}
          </div>
        </div>

        <nav className="flex flex-col space-y-2 flex-grow">
          <NavLinks />
        </nav>

        <div className="mt-6">
          <button
            onClick={handleLogout}
            className="w-full text-center flex items-center justify-center px-4 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-red-500 hover:text-white transition-colors"
          >
            Salir
          </button>
        </div>
      </aside>

      {/* Móvil */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-light-surface dark:bg-dark-surface border-t border-light-border dark:border-dark-border flex justify-around p-1 z-50">
        <NavLinks />
      </nav>
    </>
  );
};

export default Sidebar;
