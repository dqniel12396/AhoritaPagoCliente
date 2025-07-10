import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';

const DashboardPage = () => {
  return (
    // Contenedor principal que ocupa toda la pantalla
    <div className="flex h-screen bg-background text-text-base">
      {/* La barra lateral ahora se renderiza aquí */}
      <Sidebar />

      {/* Contenedor del contenido principal */}
      <div className="flex flex-col flex-1">
        <Header />
        {/* El 'main' ahora tiene scroll si el contenido es muy largo */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;