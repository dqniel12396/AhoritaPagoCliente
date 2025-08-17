// src/components/DeudaIndividual.jsx
import React, { useEffect, useMemo, useState } from "react";
import Button from "./common/Button";
import { useAuth } from "../contexts/Authcontext";
import { listGroups } from "../services/groups";
import { createDebt } from "../services/debts";

const DeudaIndividual = ({ initialGroupId, hideGroupSelect = false }) => {
  const { user } = useAuth(); // user.uid viene de /api/user
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  // form
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [selectedGroup, setSelectedGroup] = useState(initialGroupId || "");
  const [allMembers, setAllMembers] = useState(true);
  const [selectedDebtors, setSelectedDebtors] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  // 👇 NUEVO: modo de cálculo
  // "split" => prorratear entre deudores + yo
  // "single" => deuda directa (monto completo a UN deudor)
  const [calcMode, setCalcMode] = useState("split");

  // 1) Cargar mis grupos reales
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const gs = await listGroups(); // GET /api/group/mygroups
        if (!alive) return;
        setGroups(gs);
        if (!initialGroupId) {
          const firstId = (gs[0]?._id || gs[0]?.id || gs[0]?.groupId) ?? "";
          setSelectedGroup(firstId);
        }
      } catch (e) {
        if (alive) setErr(e.message || "No se pudieron cargar los grupos.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [initialGroupId]);

  // 2) Cuando cambie grupo, reset selección
  useEffect(() => {
    setAllMembers(true);
    setSelectedDebtors([]);
  }, [selectedGroup]);

  // 3) Si el modo es "single", fuerza selección manual de un miembro
  useEffect(() => {
    if (calcMode === "single") setAllMembers(false);
  }, [calcMode]);

  // 4) Miembros del grupo (IDs)
  const members = useMemo(() => {
    const g = groups.find(x => (x._id || x.id || x.groupId) === selectedGroup);
    const ids = g?.members || [];
    const myId = user?.uid || user?.id;
    return ids.filter(id => id !== myId);
  }, [groups, selectedGroup, user]);

  const toggleMember = (id) => {
    setSelectedDebtors(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);
    setSuccessMessage("");

    if (!selectedGroup) return setErr("Selecciona un grupo.");
    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) return setErr("Monto inválido.");
    if (!descripcion.trim()) return setErr("La descripción es obligatoria.");

    // Target(s)
    const targets = allMembers ? members : selectedDebtors;
    if (calcMode === "single") {
      if (targets.length !== 1)
        return setErr("Selecciona exactamente 1 deudor en modo 'Deuda directa'.");
    } else {
      if (!targets.length)
        return setErr("Debes seleccionar al menos un deudor.");
    }

    try {
      if (calcMode === "single") {
        // 1 sola deuda, monto completo
        await createDebt({
          description: descripcion.trim(),
          value: montoNum,
          debtor: targets[0],
          group: selectedGroup,
        });
      } else {
        // Prorrateo: monto / (deudores + 1)
        const share = +(montoNum / (targets.length + 1)).toFixed(2);
        await Promise.all(
          targets.map((debtorId) =>
            createDebt({
              description: descripcion.trim(),
              value: share,
              debtor: debtorId,
              group: selectedGroup,
            })
          )
        );
      }

      setSuccessMessage("¡Gasto registrado con éxito!");
      setMonto("");
      setDescripcion("");
      setSelectedDebtors([]);
      setAllMembers(calcMode === "split"); // en single dejamos manual
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (e) {
      setErr(e.message || "No fue posible registrar el gasto.");
    }
  };

  if (loading) return <div className="p-6">Cargando...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-light-text-base dark:text-dark-text-base">
        Registrar Nuevo Gasto / Deuda
      </h1>

      {err && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">
          {err}
        </div>
      )}
      {successMessage && (
        <div className="bg-green-500/20 text-green-700 dark:text-green-300 p-3 rounded-md text-center text-sm mb-4">
          {successMessage}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-lg bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border"
      >
        {/* Modo */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-semibold text-light-text-base dark:text-dark-text-base">
            Modo de creación
          </label>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="mode"
                value="split"
                checked={calcMode === "split"}
                onChange={() => setCalcMode("split")}
              />
              <span className="text-sm text-light-text-muted dark:text-dark-text-muted">
                Prorratear gasto entre deudores + tú
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="mode"
                value="single"
                checked={calcMode === "single"}
                onChange={() => setCalcMode("single")}
              />
              <span className="text-sm text-light-text-muted dark:text-dark-text-muted">
                Deuda directa (monto completo a 1 deudor)
              </span>
            </label>
          </div>
        </div>

        <div className="space-y-6">
          {/* Grupo */}
          {!hideGroupSelect && (
            <div>
              <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">
                Grupo
              </label>
              <select
                value={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
                className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
              >
                {groups.map((g) => {
                  const id = g._id || g.id || g.groupId;
                  const name = g.name || g.nombre || `Grupo ${id?.slice?.(0,6)}`;
                  return (
                    <option key={id} value={id}>{name}</option>
                  );
                })}
              </select>
            </div>
          )}

          {/* Monto */}
          <div>
            <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">
              Monto
            </label>
            <input
              type="number"
              step="0.01"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
              placeholder="0.00"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">
              Descripción
            </label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
              placeholder="Ej. Compra en el supermercado"
            />
          </div>
        </div>

        {/* Selector de miembros */}
        <div className="mt-6">
          <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">
            ¿Para quién es el gasto/deuda?
          </label>

          {calcMode === "split" && (
            <div className="flex items-center space-x-2 bg-light-background dark:bg-dark-background p-3 rounded-lg">
              <input
                type="checkbox"
                id="all-members"
                checked={allMembers}
                onChange={(e) => setAllMembers(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-light-primary focus:ring-light-primary"
              />
              <label htmlFor="all-members" className="text-light-text-base dark:text-dark-text-base">
                Todos los integrantes del grupo
              </label>
            </div>
          )}

          {(!allMembers || calcMode === "single") && (
            <div className="mt-4 pl-4 border-l-2 border-light-primary/50 dark:border-dark-primary/50 space-y-2">
              <p className="text-sm text-light-text-muted dark:text-dark-text-muted">
                {calcMode === "single"
                  ? "Selecciona el único deudor:"
                  : "Selecciona quiénes deben pagar:"}
              </p>
              {members.length === 0 ? (
                <div className="text-sm text-light-text-muted dark:text-dark-text-muted">
                  Este grupo no tiene otros miembros.
                </div>
              ) : (
                members.map((memberId) => (
                  <div key={memberId} className="flex items-center space-x-2">
                    <input
                      type={calcMode === "single" ? "radio" : "checkbox"}
                      name="debtor"
                      id={`member-${memberId}`}
                      checked={
                        calcMode === "single"
                          ? selectedDebtors[0] === memberId
                          : selectedDebtors.includes(memberId)
                      }
                      onChange={() => {
                        if (calcMode === "single") {
                          setSelectedDebtors([memberId]);
                        } else {
                          toggleMember(memberId);
                        }
                      }}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <label htmlFor={`member-${memberId}`} className="text-light-text-base dark:text-dark-text-base">
                      Miembro {memberId.slice(0, 6)}…
                    </label>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="mt-8">
          <Button type="submit">
            {calcMode === "single" ? "Crear Deuda" : "Agregar Gasto (prorrateado)"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default DeudaIndividual;
