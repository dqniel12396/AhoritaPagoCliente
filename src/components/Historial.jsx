import React from "react";

const Historial = () => {
  const transacciones = [
    { id: 1, descripcion: "Deuda con Juan", monto: 25 },
    { id: 2, descripcion: "Grupo de pizzas", monto: 40 },
  ];

  return (
    // Se eliminaron las clases de color de fondo (bg-white, dark:bg-gray-900, etc.)
    <div>
      <h1 className="text-3xl font-bold mb-6 text-light-text-base dark:text-dark-text-base">
        Historial de Transacciones
      </h1>

      <ul className="space-y-4">
        {transacciones.map((transaccion) => (
          <li
            key={transaccion.id}
            // Se usan los colores del tema para la tarjeta
            className="border border-light-border dark:border-dark-border p-4 rounded-lg bg-light-surface dark:bg-dark-surface shadow-md"
          >
            <p className="text-light-text-base dark:text-dark-text-base">
              {transaccion.descripcion}
            </p>
            <p className="text-light-text-muted dark:text-dark-text-muted">
              Monto: ${transaccion.monto}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Historial;