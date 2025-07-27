import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/Authcontext';
import { useData } from '../../contexts/DataContext';
import { Home, User, Users, List, History, Bell } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { transactions, groups, notifications } = useData();
  const navigate = useNavigate();

  const [totals, setTotals] = useState({ debe: 0, meDeben: 0 });

  // Efecto para calcular los balances totales del usuario
  useEffect(() => {
    // Se ejecuta solo si tenemos la información necesaria
    if (!user || !transactions || !groups) return;

    let totalDebe = 0;
    let totalMeDeben = 0;

    transactions.forEach(t => {
      // Solo consideramos gastos para el balance general
      if (t.type !== 'expense') return;

      // Gastos grupales
      if (t.to.startsWith('group_')) {
        const group = groups.find(g => g.id === t.to);
        if (group && group.members.includes(user.id)) {
          const amountPerPerson = t.amount / group.members.length;
          if (t.from === user.id) {
            // Yo pagué, los demás me deben mi parte
            totalMeDeben += amountPerPerson * (group.members.length - 1);
          } else {
            // Alguien más pagó, yo debo mi parte
            totalDebe += amountPerPerson;
          }
        }
      }
      // Gastos directos
      else {
        if (t.to === user.id) totalDebe += t.amount;
        if (t.from === user.id) totalMeDeben += t.amount;
      }
    });

    setTotals({ debe: totalDebe, meDeben: totalMeDeben });

  }, [user, transactions, groups]); // Se recalcula cuando los datos cambian

  // Cálculo de notificaciones no leídas
  const unreadNotifications = notifications.filter(n => n.status === 'pending').length;

  const handleLogout = () => {
    logout(navigate);
  };

  // Si no hay usuario, el sidebar no se muestra
  if (!user) return null;

  // Clases para los enlaces de navegación
  const getLinkClass = ({ isActive }) => {
    const baseClasses = "flex items-center justify-center md:justify-start px-4 py-3 rounded-lg transition-colors duration-200";
    const activeClasses = "bg-light-primary dark:bg-dark-primary text-white dark:text-dark-background shadow-md";
    const inactiveClasses = "hover:bg-light-primary/10 dark:hover:bg-dark-primary/20";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  // Componente interno para no repetir los enlaces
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

  return (
    <>
      {/* --- VISTA DESKTOP: Barra Lateral --- */}
      <aside className="hidden md:flex md:w-64 bg-light-surface dark:bg-dark-surface text-light-text-base dark:text-dark-text-base p-4 flex-col shrink-0 border-r border-light-border dark:border-dark-border">
        <div className="text-center mb-6">
          <img src={user.photo} alt="Perfil" className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-light-primary/50 dark:border-dark-primary/50" />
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
          <button onClick={handleLogout} className="w-full text-center flex items-center justify-center px-4 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-red-500 hover:text-white transition-colors">
            Salir
          </button>
        </div>
      </aside>

      {/* --- VISTA MÓVIL: Barra Inferior --- */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-light-surface dark:bg-dark-surface border-t border-light-border dark:border-dark-border flex justify-around p-1 z-50">
        <NavLinks />
      </nav>
    </>
  );
};

export default Sidebar;