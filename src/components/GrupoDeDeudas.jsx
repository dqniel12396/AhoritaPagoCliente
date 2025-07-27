import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../contexts/DataContext'; // 1. Importar useData
import { useAuth } from '../contexts/AuthContext'; // Para obtener el usuario actual
import Button from './common/Button';

const GrupoDeDeudas = () => {
  const [nombreGrupo, setNombreGrupo] = useState('');
  const [miembros, setMiembros] = useState(''); // Suponemos emails o nombres
  const { addGroup, users } = useData(); // 2. Obtener la función del contexto
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Lógica simple para encontrar IDs de usuario a partir de emails/nombres
    // En una app real, esto sería una búsqueda más robusta en el backend.
    const memberEmails = miembros.split(',').map(m => m.trim());
    const memberIds = Object.values(users)
        .filter(u => memberEmails.includes(u.email))
        .map(u => u.id);

    // 3. Añadir el usuario actual al grupo y asegurarse de que no esté duplicado
    const finalMemberIds = [...new Set([currentUser.id, ...memberIds])];

    if (!nombreGrupo || finalMemberIds.length < 2) {
        alert("El nombre del grupo es obligatorio y debe tener al menos un miembro además de ti.");
        return;
    }

    // 4. Llamar a la función del contexto
    addGroup({
      nombre: nombreGrupo,
      members: finalMemberIds
    });
    
    // 5. Redirigir a la página de grupos
    navigate('/grupos'); 
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Crear Grupo de Deudas</h1>
      <form onSubmit={handleSubmit} className="max-w-md">
        <div className="mb-4">
          <label className="block mb-2">Nombre del Grupo</label>
          <input
            type="text"
            value={nombreGrupo}
            onChange={(e) => setNombreGrupo(e.target.value)}
            className="w-full p-2 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded"
            placeholder="Ej: Viaje a la playa"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Añadir Miembros (por email, separados por comas)</label>
          <input
            type="text"
            value={miembros}
            onChange={(e) => setMiembros(e.target.value)}
            className="w-full p-2 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded"
            placeholder="ejemplo: leon@ahoritapago.com, camilo@ahoritapago.com"
          />
        </div>
        <Button onClick={handleSubmit}>
          Crear Grupo
        </Button>
      </form>
    </div>
  );
};

export default GrupoDeDeudas;