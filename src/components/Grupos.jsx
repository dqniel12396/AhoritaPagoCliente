import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './common/Button';

const Grupos = () => {
  const navigate = useNavigate();
  const grupos = [
    { id: 1, nombre: "Viaje a la Costa", integrantes: 5 },
    { id: 2, nombre: "Piso Compartido", integrantes: 3 },
    { id: 3, nombre: "Fútbol de los Jueves", integrantes: 12 },
    { id: 4, nombre: "Regalo Cumpleaños de Ana", integrantes: 8 },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-text-base">Grupos</h1>
      <div className="flex space-x-4 mb-8">
        <Button onClick={() => navigate("/crear-grupo")}>Crear Grupo</Button>
        <Button onClick={() => navigate("/unirse-grupo")}>Unirse a Grupo</Button>
      </div>
      <div className="bg-surface p-6 rounded-lg shadow-md border border-border-color">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6 text-center">
          {grupos.map(grupo => (
            <div key={grupo.id} className="flex flex-col items-center group cursor-pointer">
              <div className="w-28 h-28 sm:w-32 sm:h-32 bg-red-500 dark:bg-red-700 rounded-full flex flex-col justify-center items-center text-white p-2 shadow-lg transform transition-transform group-hover:scale-110">
                <span className="font-bold text-base leading-tight block w-full px-1 truncate">{grupo.nombre}</span>
                <span className="text-xs mt-1">({grupo.integrantes} integrantes)</span>
              </div>
              <button className="mt-3 font-semibold text-primary hover:underline">
                DETALLE
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Grupos;