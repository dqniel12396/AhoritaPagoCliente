// src/components/Resumen.jsx
import React, { useEffect, useMemo, useState } from "react";
import { getPaymentSummary } from "../services/payments";

const Resumen = () => {
  const [debts, setDebts] = useState([]);
  const [credits, setCredits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setErr(null);
        const { debts, credits } = await getPaymentSummary();
        if (!alive) return;
        setDebts(debts || []);
        setCredits(credits || []);
      } catch (e) {
        if (alive) setErr(e.message || "No fue posible cargar el resumen.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const totals = useMemo(() => {
    const debo = debts.reduce((a, x) => a + Number(x.amount || 0), 0);
    const meDeben = credits.reduce((a, x) => a + Number(x.amount || 0), 0);
    return { debo, meDeben };
  }, [debts, credits]);

  const fmtDate = (d) => (d ? new Date(d).toLocaleDateString() : "—");
  const fmtAmount = (n) => `$${Number(n || 0).toLocaleString()}`;

  if (loading) {
    return (
      <p className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">
        Cargando resumen...
      </p>
    );
  }
  if (err) return <div className="p-4 text-red-500 font-medium">Error: {err}</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">
          Resumen de Cuentas
        </h1>
        <div className="flex gap-3">
          <span className="px-3 py-1 rounded-lg bg-red-500/15 text-red-500 font-semibold">
            Debo: {fmtAmount(totals.debo)}
          </span>
          <span className="px-3 py-1 rounded-lg bg-green-500/15 text-green-600 font-semibold">
            Me deben: {fmtAmount(totals.meDeben)}
          </span>
        </div>
      </div>

      {/* Mis Deudas */}
      <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-red-500">Mis Deudas</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border">
                <th className="p-2 font-semibold">Descripción</th>
                <th className="p-2 font-semibold">Grupo</th>
                <th className="p-2 font-semibold">Con</th>
                <th className="p-2 font-semibold">Fecha</th>
                <th className="p-2 text-right font-semibold">Monto</th>
              </tr>
            </thead>
            <tbody>
              {debts.length > 0 ? (
                debts.map((d, idx) => (
                  <tr key={d.id || idx} className="border-b border-light-border/50 dark:border-dark-border/50">
                    <td className="p-2">{d.description}</td>
                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">
                      {d.group || "—"}
                    </td>
                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">
                      {d.with || "—"}
                    </td>
                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">
                      {fmtDate(d.date)}
                    </td>
                    <td className="p-2 text-right font-semibold text-red-500">
                      {fmtAmount(d.amount)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">
                    No tienes deudas pendientes.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Me Deben */}
      <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-green-500">Me Deben</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border">
                <th className="p-2 font-semibold">Descripción</th>
                <th className="p-2 font-semibold">Grupo</th>
                <th className="p-2 font-semibold">Con</th>
                <th className="p-2 font-semibold">Fecha</th>
                <th className="p-2 text-right font-semibold">Monto</th>
              </tr>
            </thead>
            <tbody>
              {credits.length > 0 ? (
                credits.map((c, idx) => (
                  <tr key={c.id || idx} className="border-b border-light-border/50 dark:border-dark-border/50">
                    <td className="p-2">{c.description}</td>
                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">
                      {c.group || "—"}
                    </td>
                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">
                      {c.with || "—"}
                    </td>
                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">
                      {fmtDate(c.date)}
                    </td>
                    <td className="p-2 text-right font-semibold text-green-600">
                      {fmtAmount(c.amount)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">
                    Nadie te debe dinero.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Resumen;
