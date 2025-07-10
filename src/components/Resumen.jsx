import React from 'react';

const Resumen = () => {
  // Datos de ejemplo para el diseño
  const deudas = [
    { id: 1, concepto: "Cena de equipo", monto: 25.50 },
    { id: 2, concepto: "Regalo para Ana", monto: 10.00 },
  ];
  const saldoAFavor = [
    { id: 1, concepto: "Almuerzo de ayer", monto: 15.00 },
    { id: 2, concepto: "Entradas al cine", monto: 22.00 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-text-base">Resumen</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Columna de Deudas */}
        <div className="bg-surface p-6 rounded-lg shadow-md border border-border-color">
          <h2 className="text-2xl font-bold mb-4 text-center text-red-500">DEUDAS (Lo que debo)</h2>
          <div className="space-y-4">
            {deudas.map(deuda => (
              <div key={deuda.id} className="flex justify-between items-center bg-background p-3 rounded-md">
                <span className="text-text-muted">{deuda.concepto}</span>
                <span className="font-bold text-red-500">${deuda.monto.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Columna de Saldo a Favor */}
        <div className="bg-surface p-6 rounded-lg shadow-md border border-border-color">
          <h2 className="text-2xl font-bold mb-4 text-center text-green-500">SALDO A FAVOR (Me deben)</h2>
          <div className="space-y-4">
            {saldoAFavor.map(saldo => (
              <div key={saldo.id} className="flex justify-between items-center bg-background p-3 rounded-md">
                <span className="text-text-muted">{saldo.concepto}</span>
                <span className="font-bold text-green-500">${saldo.monto.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resumen;