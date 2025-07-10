// src/pages/DashboardPage.jsx

import React from 'react';
import { Outlet } from 'react-router-dom'; // <-- 1. IMPORTA Outlet
import Header from '../components/layout/Header'; // Asegúrate que la ruta sea correcta
import Sidebar from '../components/layout/Sidebar'; // Asegúrate que la ruta sea correcta

const DashboardPage = () => {
  return (
    <div className="flex h-screen bg-background text-text-base">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          {/* 2. USA Outlet AQUÍ
            En lugar de 'children', usamos <Outlet />.
            Aquí se renderizarán tus componentes como <Resumen />, <Perfil />, etc.
          */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;