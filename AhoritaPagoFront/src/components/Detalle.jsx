import React from 'react';

const Detalle = ({ detalles }) => {
  return (
    <div className="container mx-auto py-8">
      <h2 className="text-2xl font-bold mb-4">Detalle de Deuda</h2>
      <table className="min-w-full border border-primary">
        <thead>
          <tr className="bg-background">
            <th className="border border-primary p-2">Nombre</th>
            <th className="border border-primary p-2">Fecha</th>
            <th className="border border-primary p-2">Monto</th>
            <th className="border border-primary p-2">Grupo</th>
            <th className="border border-primary p-2">Descripción</th>
          </tr>
        </thead>
        <tbody>
          {detalles.map((item, index) => (
            <tr key={index} className="text-center">
              <td className="border border-primary p-2">{item.nombre}</td>
              <td className="border border-primary p-2">{item.fecha}</td>
              <td className="border border-primary p-2">{item.monto}</td>
              <td className="border border-primary p-2">{item.grupo}</td>
              <td className="border border-primary p-2">{item.descripcion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Detalle;
