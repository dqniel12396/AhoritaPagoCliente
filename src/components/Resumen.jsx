import React, { useState, useEffect, useMemo } from "react";

const Resumen = ({ debts = [] }) => {
  const [sortOption, setSortOption] = useState("fechaAsc");
  const [filteredDebts, setFilteredDebts] = useState([]);

  // Memoriza `debts` para evitar que cambie en cada render
  const memoizedDebts = useMemo(() => debts, [JSON.stringify(debts)]);

  useEffect(() => {
    if (!Array.isArray(memoizedDebts)) {
      console.error("Error: debts no es un array", memoizedDebts);
      return;
    }

    let sorted = [...memoizedDebts];

    switch (sortOption) {
      case "fechaAsc":
        sorted.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
        break;
      case "fechaDesc":
        sorted.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        break;
      case "montoAsc":
        sorted.sort((a, b) => a.monto - b.monto);
        break;
      case "montoDesc":
        sorted.sort((a, b) => b.monto - a.monto);
        break;
      case "nombreAsc":
        sorted.sort((a, b) => a.nombre.localeCompare(b.nombre));
        break;
      case "nombreDesc":
        sorted.sort((a, b) => b.nombre.localeCompare(a.nombre));
        break;
      case "estadoLiquidado":
        sorted = sorted.filter((d) => d.liquidado);
        break;
      case "estadoPendiente":
        sorted = sorted.filter((d) => !d.liquidado);
        break;
      default:
        break;
    }

    // Verifica si los datos realmente cambiaron antes de actualizar el estado
    if (JSON.stringify(sorted) !== JSON.stringify(filteredDebts)) {
      setFilteredDebts(sorted);
    }
  }, [sortOption, memoizedDebts]);

  return (
    <div className="container mx-auto py-8  text-[var(--color-text)] dark:text-[var(--color-dark-text)] bg-[var(--color-background)] dark:bg-[var(--color-dark-background)]">
      <h1 className="text-3xl font-bold mb-6 dark:text-gray-300">
        Resumen de Deudas
      </h1>
      <div className="mb-4">
        <label className="mr-2 dark:text-gray-300">Ordenar por:</label>
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-primary p-2 rounded dark:bg-gray-800 dark:text-white focus:outline-none"
        >
          <option value="fechaAsc">Fecha: Antiguo a Nuevo</option>
          <option value="fechaDesc">Fecha: Nuevo a Antiguo</option>
          <option value="montoAsc">Monto: Bajo a Alto</option>
          <option value="montoDesc">Monto: Alto a Bajo</option>
          <option value="nombreAsc">Nombre: A-Z</option>
          <option value="nombreDesc">Nombre: Z-A</option>
          <option value="estadoLiquidado">Estado: Liquidado</option>
          <option value="estadoPendiente">Estado: Pendiente</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-primary dark:border-gray-700">
          <thead>
            <tr>
              <th className="border border-primary dark:border-gray-700 p-2">
                Deudas
              </th>
              <th className="border border-primary dark:border-gray-700 p-2">
                Saldo a Favor
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredDebts.length > 0 ? (
              filteredDebts.map((debt) => (
                <tr key={debt.id} className="text-center">
                  <td className="border border-primary dark:border-gray-700 p-2">
                    {debt.deuda}
                  </td>
                  <td className="border border-primary dark:border-gray-700 p-2">
                    {debt.saldoAFavor}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="2"
                  className="border border-primary dark:border-gray-700 p-2 text-center"
                >
                  No hay deudas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Resumen;
    