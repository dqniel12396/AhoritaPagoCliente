import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from './common/Button';
import { useData } from '../contexts/DataContext'; // 1. Importar useData

const Grupos = () => {
  const navigate = useNavigate();
  const { groups } = useData(); // 2. Usar los grupos del contexto

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-light-text-base dark:text-dark-text-base">Grupos</h1>
      <div className="flex space-x-4 mb-8">
        <Button onClick={() => navigate("/crear-grupo")}>Crear Grupo</Button>
        <Button onClick={() => navigate("/unirse-grupo")}>Unirse a Grupo</Button>
      </div>

      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-8 text-center">
          {/* 3. Mapear los grupos del contexto */}
          {groups.map(grupo => (
            <Link to={`/grupos/${grupo.id}`} key={grupo.id} className="flex flex-col items-center group cursor-pointer">
              <div className="w-28 h-28 sm:w-32 sm:h-32 bg-red-500 dark:bg-red-700 rounded-full flex flex-col justify-center items-center text-white p-2 shadow-lg transform transition-transform group-hover:scale-110">
                <span className="font-bold text-base leading-tight block w-full px-1 truncate">{grupo.nombre}</span>
                <span className="text-xs mt-1">({grupo.members.length} integrantes)</span>
              </div>
              <span className="mt-3 font-semibold text-light-primary dark:text-dark-primary hover:underline">
                VER DETALLE
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Grupos;