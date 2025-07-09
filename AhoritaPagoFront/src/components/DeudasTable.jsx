import React from 'react';

const DeudasTable = ({ deudas, onLiquidar, onAbonar, onVerDetalle }) => {
  return (
    <table className="min-w-full border border-primary">
      <thead>
        <tr className="bg-background">
          <th className="border border-primary p-2">Nombre</th>
          <th className="border border-primary p-2">Monto</th>
          <th className="border border-primary p-2">Liquidado</th>
          <th className="border border-primary p-2">Abonado</th>
          <th className="border border-primary p-2">Detalle</th>
        </tr>
      </thead>
      <tbody>
        {deudas.map((deuda) => (
          <tr key={deuda.id} className="text-center">
            <td className="border border-primary p-2">{deuda.nombre}</td>
            <td className="border border-primary p-2">{deuda.monto}</td>
            <td className="border border-primary p-2">{deuda.liquidado ? 'Sí' : 'No'}</td>
            <td className="border border-primary p-2">{deuda.abonado}</td>
            <td className="border border-primary p-2">
              <button onClick={() => onLiquidar(deuda.id)} className="text-primary mr-2">Liquidar</button>
              <button onClick={() => onAbonar(deuda.id)} className="text-primary mr-2">Abonar</button>
              <button onClick={() => onVerDetalle(deuda.id)} className="text-primary">Ver</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DeudasTable;
