import React, { useState } from 'react';
import Button from './common/Button';

const DeudaIndividual = () => {
  const [monto, setMonto] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // Datos de ejemplo para la lista de deudas
  const deudasExistentes = [
    { id: 1, nombre: 'Juan Pérez', monto: 75.00 },
    { id: 2, nombre: 'Tienda de la esquina', monto: 20.50 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ monto, descripcion });
    // Lógica para agregar la deuda
  };

  return (
    // Contenedor principal sin color de fondo propio.
    <div className="space-y-8">
      {/* Sección para crear una nueva deuda */}
      <div>
        <h2 className="text-2xl font-bold mb-4 text-light-text-base dark:text-dark-text-base">
          Crear Deuda
        </h2>
        <form onSubmit={handleSubmit} className="max-w-md bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border">
          <div className="mb-4">
            <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">Monto</label>
            <input
              type="number"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
              placeholder="0.00"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">Descripción</label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent"
              placeholder="Ej. Cena del viernes"
            />
          </div>
          <Button type="submit">Agregar Deuda</Button>
        </form>
      </div>

      {/* Sección para listar las deudas existentes */}
      <div>
        <h2 className="text-2xl font-bold mb-4 text-light-text-base dark:text-dark-text-base">
          Mis Deudas
        </h2>
        <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg shadow-md border border-light-border dark:border-dark-border">
          {/* Cabecera de la tabla */}
          <div className="grid grid-cols-4 gap-4 p-2 font-bold text-light-text-muted dark:text-dark-text-muted border-b border-light-border dark:border-dark-border">
            <div>Nombre</div>
            <div className="text-right">Monto</div>
            <div colSpan="2" className="text-center">Acciones</div>
          </div>
          {/* Cuerpo de la tabla */}
          <ul className="space-y-2 mt-2">
            {deudasExistentes.map((deuda) => (
              <li key={deuda.id} className="grid grid-cols-4 gap-4 items-center p-2 rounded-md hover:bg-light-background dark:hover:bg-dark-background">
                <div className="text-light-text-base dark:text-dark-text-base">{deuda.nombre}</div>
                <div className="text-right text-red-500 font-semibold">${deuda.monto.toFixed(2)}</div>
                <div className="col-span-2 flex justify-center space-x-2">
                  <button className="text-xs text-light-primary dark:text-dark-primary hover:underline">LIQUIDAR</button>
                  <button className="text-xs text-light-accent dark:text-dark-accent hover:underline">ABONAR</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DeudaIndividual;