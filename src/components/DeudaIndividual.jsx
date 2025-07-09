import React, { useState } from 'react';
import Button from './common/Button';

const DeudaIndividual = () => {
  const [monto, setMonto] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ monto, descripcion });
    // Lógica para agregar la deuda (por ejemplo, llamar a una API)
  };

  return (
    <div className="container mx-auto py-8 bg-white dark:bg-gray-900 text-black dark:text-white">
      <h1 className="text-3xl font-bold mb-6">Nueva Deuda Individual</h1>
      <form onSubmit={handleSubmit} className="max-w-md">
        <div className="mb-4">
          <label className="block mb-2">Monto</label>
          <input
            type="number"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            className="w-full p-2 bg-background border border-primary rounded placeholder-gray-500 dark:placeholder-gray-400"
            placeholder="Ingrese el monto"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2">Descripción</label>
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="w-full p-2 bg-background border border-primary rounded placeholder-gray-500 dark:placeholder-gray-400"
            placeholder="Descripción de la deuda"
          />
        </div>
        <Button type="submit">Agregar Deuda</Button>
      </form>
    </div>
  );
};

export default DeudaIndividual;
