import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../contexts/Authcontext";
import { listGroups } from "../services/groups";
import { listDebtsByGroup } from "../services/debts";

const fmtMoney = (n) => `$${Number(n || 0).toFixed(2)}`;
const fmtDate = (s) => {
  if (!s) return "—";
  const d = new Date(s);
  return isNaN(d) ? s : d.toLocaleDateString();
};

const Historial = () => {
  const { user, loading: authLoading } = useAuth();
  const [groups, setGroups] = useState([]);
  const [debtsByGroup, setDebtsByGroup] = useState({});
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const myId = user?.uid || user?.id;

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setErr(null);

        // 1) Cargar mis grupos
        const gs = await listGroups(); // GET /api/group/mygroups
        if (!alive) return;
        setGroups(gs);

        // 2) Cargar deudas por grupo en paralelo
        const pairs = await Promise.all(
          gs.map(async (g) => {
            const gid = g._id || g.id || g.groupId;
            try {
              const ds = await listDebtsByGroup(gid); // GET /api/debts?group=...
              return [gid, ds];
            } catch (e) {
              console.warn("[Historial] listDebtsByGroup", gid, e.message);
              return [gid, []];
            }
          })
        );

        if (!alive) return;
        const dict = {};
        pairs.forEach(([gid, ds]) => (dict[gid] = ds));
        setDebtsByGroup(dict);
      } catch (e) {
        if (alive) setErr(e.message || "No se pudo cargar el historial.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // Normaliza a “movimientos” (debo / me deben), ordenados por fecha desc
  const movements = useMemo(() => {
    const items = [];

    for (const g of groups) {
      const gid = g._id || g.id || g.groupId;
      const gname = g.name || g.nombre || "Grupo";
      const debts = debtsByGroup[gid] || [];

      for (const d of debts) {
        const id = d._id || d.id;
        const description = d.description || d.note || "Deuda";
        const amount = Number(d.value ?? d.amount ?? 0);
        const date = d.date || d.createdAt || "";
        const debtorId = d.debtor || d.debtorId || d.debtor_id || d.userDebtorId;
        const creditorId = d.creditor || d.creditorId || d.owner || d.userId || d.createdBy;
        const settled = d.settled || d.paid || d.status === "settled" || d.status === "paid";

        // Si está saldada, la omitimos del historial “pendiente”
        if (settled) continue;

        // Clasificamos respecto al usuario actual
        if (debtorId === myId) {
          items.push({
            id,
            date,
            amount,
            description,
            groupName: gname,
            type: "debo", // yo debo
          });
        } else if (creditorId === myId) {
          items.push({
            id,
            date,
            amount,
            description,
            groupName: gname,
            type: "medeben", // me deben
          });
        }
      }
    }

    return items.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [groups, debtsByGroup, myId]);

  if (authLoading || loading)
    return (
      <div className="p-4 text-center text-light-text-muted dark:text-dark-text-muted">
        Cargando historial...
      </div>
    );
  if (err)
    return <div className="p-4 text-red-500 font-medium">Error: {err}</div>;
  if (!user) return null;

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-6 text-light-text-base dark:text-dark-text-base">
        Historial
      </h1>

      {movements.length > 0 ? (
        <ul className="space-y-4">
          {movements.map((m) => (
            <li
              key={m.id}
              className="border border-light-border dark:border-dark-border p-4 rounded-lg bg-light-surface dark:bg-dark-surface shadow-md"
            >
              <p className="font-semibold text-light-text-base dark:text-dark-text-base">
                {m.description}
              </p>
              <p className="text-sm text-light-text-muted dark:text-dark-text-muted">
                {m.type === "debo"
                  ? `Deuda pendiente en "${m.groupName}"`
                  : `Saldo a favor en "${m.groupName}"`}
              </p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs bg-light-background dark:bg-dark-background px-2 py-1 rounded">
                  {fmtDate(m.date)}
                </span>
                <p
                  className={`font-bold ${
                    m.type === "debo" ? "text-red-500" : "text-green-500"
                  }`}
                >
                  {fmtMoney(m.amount)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center p-8 bg-light-surface dark:bg-dark-surface rounded-lg">
          No hay movimientos pendientes en tu historial.
        </p>
      )}
    </div>
  );
};

export default Historial;
