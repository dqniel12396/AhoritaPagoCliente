import React from "react";
import { useNavigate } from "react-router-dom";
import Button from './common/Button';

const Grupos = ({ grupos = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto py-8 bg-white dark:bg-gray-900 text-black dark:text-white transition-all duration-300">
      <h1 className="text-3xl font-bold mb-6 text-cyberpink dark:text-pink-400 text-center">
        🎭 Mis Grupos 🎭
      </h1>

      {/* Botones */}
      <div className="flex space-x-4 mb-6 justify-center">
        <Button onClick={() => navigate("/crear-grupo")}>➕ Crear Grupo</Button>
        <Button onClick={() => navigate("/unirse-grupo")}>🔗 Unirse a Grupo</Button>
      </div>

      {/* Contenedor de grupos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-xl shadow-lg border border-cyberpurple dark:border-purple-700 dark:bg-gray-800 transition-all duration-300">
        {grupos.length > 0 ? (
          grupos.map((grupo) => (
            <div
              key={grupo.id}
              className="border border-primary dark:border-gray-600 p-4 rounded-xl shadow-md text-center transform transition-transform hover:scale-105 bg-background dark:bg-gray-700"
            >
              <h2 className="text-2xl font-bold text-cyberyellow dark:text-yellow-300">
                {grupo.titulo}
              </h2>
              <div className="mt-2 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-background font-bold dark:bg-blue-500 dark:text-white">
                {grupo.miembros}
              </div>
            </div>
          ))
        ) : (
          <p className="text-cyberyellow dark:text-yellow-300 text-center col-span-3">
            No hay grupos disponibles.
          </p>
        )}
      </div>
    </div>
  );
};

export default Grupos;
