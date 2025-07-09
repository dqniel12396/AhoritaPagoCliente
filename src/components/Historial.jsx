import React from "react";

const Historial = () => {
  const transacciones = [
    { id: 1, descripcion: "Deuda con Juan", monto: 25 },
    { id: 2, descripcion: "Grupo de pizzas", monto: 40 },
  ];

  return (
    <div className="container mx-auto py-8 bg-white dark:bg-gray-900 text-black dark:text-white transition-all duration-300">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-300">
        Historial de Transacciones
      </h1>

      <ul className="space-y-4">
        {transacciones.map((transaccion) => (
          <li
            key={transaccion.id}
            className="border border-primary dark:border-gray-600 p-4 rounded bg-gray-100 dark:bg-gray-800 shadow-md transition-all duration-300"
          >
            <p className="text-gray-900 dark:text-gray-300">
              {transaccion.descripcion}
            </p>
            <p className="text-gray-700 dark:text-gray-400">
              Monto: ${transaccion.monto}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Historial;
