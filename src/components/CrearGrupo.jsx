import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react'; // Importamos un ícono de flecha

const CrearGrupo = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="flex items-center mb-6">
        {/* --- ESTE ES EL BOTÓN DE VOLVER --- */}
        <button 
          onClick={() => navigate('/grupos')} 
          className="p-2 rounded-full hover:bg-light-surface/50 dark:hover:bg-dark-surface/50 mr-4"
          aria-label="Volver a grupos"
        >
          <ArrowLeft className="text-light-text-base dark:text-dark-text-base" />
        </button>
        <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">
          Crear Nuevo Grupo
        </h1>
      </div>

      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md">
        <p className="text-light-text-muted dark:text-dark-text-muted">
          Aquí iría el formulario para crear un nuevo grupo.
        </p>
        {/* Aquí puedes añadir los inputs para el nombre del grupo, miembros, etc. */}
      </div>
    </div>
  );
};

export default CrearGrupo;