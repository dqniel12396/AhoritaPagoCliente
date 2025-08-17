import React, { useEffect, useMemo, useState } from "react";
import Button from "./common/Button";
import { listGroups } from "../services/groups";
import { createDebt } from "../services/debts";
import { useAuth } from "../contexts/Authcontext";

const CrearDeudaForm = () => {
  const { user } = useAuth(); // para excluirte como deudor
  const myId = user?.uid || user?.id;

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  // form
  const [groupId, setGroupId] = useState("");
  const [debtorId, setDebtorId] = useState("");
  const [description, setDescription] = useState("");
  const [value, setValue] = useState("");
  const [done, setDone] = useState("");

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const gs = await listGroups(); // GET /api/group/mygroups
        if (!alive) return;
        setGroups(gs);
        const first = gs[0];
        const firstId = first?._id || first?.id || first?.groupId || "";
        setGroupId(firstId);
      } catch (e) {
        if (alive) setErr(e.message || "No se pudieron cargar tus grupos.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const members = useMemo(() => {
    const g = groups.find(x => (x._id || x.id || x.groupId) === groupId);
    const ids = g?.members || [];
    return ids.filter(id => id !== myId); // no puedes ser tu propio deudor
  }, [groups, groupId, myId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);
    setDone("");

    const v = Number(value);
    if (!groupId) return setErr("Selecciona un grupo.");
    if (!debtorId) return setErr("Selecciona el deudor.");
    if (!description.trim()) return setErr("La descripción es obligatoria.");
    if (!v || v <= 0) return setErr("El valor debe ser mayor a 0.");

    try {
      const debt = await createDebt({
        description: description.trim(),
        value: v,
        debtor: debtorId,
        group: groupId,
      });
      console.log("[CrearDeuda] creada:", debt);
      setDone("¡Deuda creada con éxito!");
      setDescription("");
      setValue("");
      // mantener grupo/deudor seleccionados o resetearlos si prefieres
    } catch (e) {
      setErr(e.message || "No fue posible crear la deuda.");
    }
  };

  if (loading) return <div className="p-4">Cargando...</div>;

  return (
    <form onSubmit={handleSubmit} className="max-w-lg bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border space-y-4">
      <h2 className="text-xl font-bold">Crear Deuda</h2>

      {err && (
        <div className="p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">
          {err}
        </div>
      )}
      {done && (
        <div className="p-3 rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-200">
          {done}
        </div>
      )}

      {/* Grupo */}
      <div>
        <label className="block mb-1 text-sm text-light-text-muted dark:text-dark-text-muted">Grupo</label>
        <select
          value={groupId}
          onChange={(e) => setGroupId(e.target.value)}
          className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
        >
          {groups.map((g) => {
            const id = g._id || g.id || g.groupId;
            const name = g.name || g.nombre || `Grupo ${id?.slice?.(0,6)}`;
            return <option key={id} value={id}>{name}</option>;
          })}
        </select>
      </div>

      {/* Deudor */}
      <div>
        <label className="block mb-1 text-sm text-light-text-muted dark:text-dark-text-muted">Deudor (miembro del grupo)</label>
        <select
          value={debtorId}
          onChange={(e) => setDebtorId(e.target.value)}
          className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
        >
          <option value="">— Selecciona —</option>
          {members.map((id) => (
            <option key={id} value={id}>
              {id} {/* Cuando tengas nombres de usuarios, reemplaza por el nombre */}
            </option>
          ))}
        </select>
        {members.length === 0 && (
          <p className="text-xs text-light-text-muted dark:text-dark-text-muted mt-1">
            Este grupo no tiene otros integrantes.
          </p>
        )}
      </div>

      {/* Descripción */}
      <div>
        <label className="block mb-1 text-sm text-light-text-muted dark:text-dark-text-muted">Descripción</label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
          placeholder="Ej. cena, mercado, gasolina…"
        />
      </div>

      {/* Monto */}
      <div>
        <label className="block mb-1 text-sm text-light-text-muted dark:text-dark-text-muted">Valor</label>
        <input
          type="number"
          step="0.01"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
          placeholder="20000"
        />
      </div>

      <div className="pt-2">
        <Button type="submit">Crear Deuda</Button>
      </div>
    </form>
  );
};

export default CrearDeudaForm;
