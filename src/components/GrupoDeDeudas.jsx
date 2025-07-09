import React, { useState } from 'react';
import Button from './Button';

const GrupoDeDeudas = () => {
  const [nombreGrupo, setNombreGrupo] = useState('');
  const [miembros, setMiembros] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica para crear el grupo, por ejemplo enviando la data al backend.
    console.log({ nombreGrupo, miembros });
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
            className="w-full p-2 bg-background border border-primary rounded"
            placeholder="Nombre del grupo"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Miembros (separados por comas)</label>
          <input
            type="text"
            value={miembros}
            onChange={(e) => setMiembros(e.target.value)}
            className="w-full p-2 bg-background border border-primary rounded"
            placeholder="ejemplo: usuario1, usuario2"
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
