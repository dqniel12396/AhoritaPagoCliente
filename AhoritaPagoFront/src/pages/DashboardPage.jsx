import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Layout/Sidebar';
import ThemeToggle from '../components/ThemeToggle';

const Dashboard = ({ user }) => {
  return (
    <div className="flex min-h-screen relative text-[var(--color-text)] dark:text-[var(--color-dark-text)] bg-[var(--color-background)] dark:bg-[var(--color-dark-background)]">
      <ThemeToggle />
      <Sidebar user={user} />
      <div className="flex-1 bg-lightBackground dark:bg-background text-lightText dark:text-text p-4 ">
        {/* Se renderizan las rutas hijas */}
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
