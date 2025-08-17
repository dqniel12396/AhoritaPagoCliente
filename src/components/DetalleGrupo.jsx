// src/components/DetalleGrupo.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "./common/Button";
import { getGroup, listGroups } from "../services/groups";
import { getGroupDebts } from "../services/payments";
import { getUserById } from "../services/users";           // 👈 NUEVO
import { useAuth } from "../contexts/Authcontext";
import { Key, ClipboardCopy, Check, Users, ArrowLeft } from "lucide-react";

const fmt = (n) => Number(n || 0).toLocaleString("es-CO");

const DetalleGrupo = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();

  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const [copied, setCopied] = useState(false);

  // historial del grupo
  const [groupDebts, setGroupDebts] = useState([]);
  const [histErr, setHistErr] = useState(null);
  const [histLoading, setHistLoading] = useState(false);

  // 👇 nombres resueltos de los miembros (a partir de IDs)
  const [membersResolved, setMembersResolved] = useState([]);
  const [membersLoading, setMembersLoading] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        setErr(null);

        let g;
        try {
          g = await getGroup(groupId);
        } catch {
          const all = await listGroups();
          g = (all || []).find((x) => (x._id || x.id || x.groupId) === groupId);
        }
        if (!alive) return;
        if (!g) throw new Error("No se encontró el grupo.");
        setGroup(g);
      } catch (e) {
        if (alive) setErr(e.message || "Error cargando el grupo.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [groupId]);

  // 🔹 Traer historial (por code o id) – igual que ya tenías
  useEffect(() => {
    if (!group) return;
    let alive = true;
    (async () => {
      try {
        setHistLoading(true);
        setHistErr(null);

        const code = group.code || group.inviteCode || null;
        const id = group._id || group.id || group.groupId;

        const debts = await getGroupDebts({ groupCode: code, groupId: id });
        if (!alive) return;
        setGroupDebts(debts);
      } catch (e) {
        if (alive) setHistErr(e.message || "No fue posible cargar el historial.");
      } finally {
        if (alive) setHistLoading(false);
      }
    })();
    return () => { alive = false; };
  }, [group]);

  // 🔹 HIDRATAR MIEMBROS: si vienen como IDs, consulta /api/user/id por cada uno
  useEffect(() => {
    if (!group) return;

    // Si el backend ya entrega objetos con name/nickname, úsalo tal cual
    const raw = group.members || [];
    const membersAreObjects = typeof raw[0] === "object" && raw[0] !== null && (raw[0].name || raw[0].nickname);

    if (membersAreObjects) {
      setMembersResolved(
        raw.map((m) => ({
          uid: m.uid || m._id || m.id,
          name: m.name || m.nickname || "Usuario",
        }))
      );
      return;
    }

    // Si son IDs, los resolvemos
    let alive = true;
    (async () => {
      try {
        setMembersLoading(true);
        // dedup por si vienen repetidos
        const ids = [...new Set(raw.filter(Boolean))];

        const results = await Promise.all(
          ids.map(async (id) => {
            const u = await getUserById(id);
            return {
              uid: id,
              name: u.name || u.nickname || "Usuario",
            };
          })
        );

        if (!alive) return;
        setMembersResolved(results);
      } catch {
        if (alive) setMembersResolved([]);
      } finally {
        if (alive) setMembersLoading(false);
      }
    })();

    return () => { alive = false; };
  }, [group]);

  const myId = currentUser?.uid || currentUser?.id;

  const isAdmin = useMemo(() => {
    if (!group || !myId) return false;
    const adminId = String(group.admin || group.owner || group.createdBy || "");
    return adminId && String(myId) === adminId;
  }, [group, myId]);

  const code = group?.code || group?.inviteCode || null;

  const copyCode = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  if (loading) return <div className="p-8 text-center">Cargando...</div>;
  if (err || !group) return <div className="p-8 text-center">Grupo no encontrado.</div>;

  const name = group.name || group.nombre || "Grupo";
  const membersCount = (group.members || []).length || group.membersCount || 0;

  return (
    <div className="space-y-8 p-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/grupos")}
            className="p-2 rounded-full hover:bg-light-surface/50 dark:hover:bg-dark-surface/50"
            aria-label="Volver a grupos"
          >
            <ArrowLeft className="text-light-text-base dark:text-dark-text-base" />
          </button>

          <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">
            {name}
          </h1>

          {isAdmin && code && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-light-border dark:border-dark-border bg-light-surface/60 dark:bg-dark-surface/60 text-xs">
              <Key size={14} />
              <span className="font-mono tracking-wider">{code}</span>
              <button
                type="button"
                onClick={copyCode}
                title="Copiar código"
                className="p-1 rounded hover:bg-light-background/60 dark:hover:bg-dark-background/60 transition-colors"
              >
                {copied ? <Check size={14} /> : <ClipboardCopy size={14} />}
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Button className="!py-2 !px-4 text-sm">Invitar Persona</Button>
          <Button className="!py-2 !px-4 text-sm !bg-red-500/80 hover:!bg-red-500">
            Salir del Grupo
          </Button>
        </div>
      </div>

      {/* Integrantes */}
      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border">
        <div className="flex items-center gap-2 text-light-text-muted dark:text-dark-text-muted mb-2">
          <Users size={18} />
          <span className="font-medium">Integrantes:</span>
          <span>{membersCount}</span>
          {membersLoading && <span className="text-xs ml-2">cargando nombres…</span>}
        </div>

        <ul className="list-disc pl-6 text-light-text-base dark:text-dark-text-base">
          {membersResolved.length
            ? membersResolved.map((m) => <li key={m.uid}>{m.name}</li>)
            : (group.members || []).map((id) => (
                <li key={id}>Miembro {String(id).slice(0, 6)}…</li>
              ))}
        </ul>
      </div>

      {/* Historial del Grupo (igual que ya tenías) */}
      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border">
        <h2 className="text-2xl font-bold mb-4 text-light-text-base dark:text-dark-text-base">
          Historial del Grupo
        </h2>

        {histLoading && <div>Cargando historial…</div>}
        {histErr && <div className="text-red-500">{histErr}</div>}

        {!histLoading && !histErr && (
          groupDebts.length ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead>
                  <tr className="border-b border-light-border dark:border-dark-border">
                    <th className="p-2 font-semibold">Descripción</th>
                    <th className="p-2 font-semibold">Acreedor</th>
                    <th className="p-2 font-semibold">Deudor(es)</th>
                    <th className="p-2 font-semibold">Fecha</th>
                    <th className="p-2 text-right font-semibold">Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {groupDebts.map((d) => {
                    const cred = d.creditor || {};
                    const debtors = Array.isArray(d.debtor) ? d.debtor : [];
                    const debtorNames = debtors.map(u => u.name || u.nickname || "Usuario").join(", ");
                    const fecha = (d.debtDate || d.date || d.createdAt || "").slice(0, 10);
                    const monto = Number(d.value ?? d.amount ?? 0);
                    return (
                      <tr key={d._id || d.id} className="border-b border-light-border dark:border-dark-border last:border-b-0">
                        <td className="p-2">{d.description || "—"}</td>
                        <td className="p-2">{cred.name || cred.nickname || "Usuario"}</td>
                        <td className="p-2">{debtorNames || "—"}</td>
                        <td className="p-2 text-light-text-muted dark:text-dark-text-muted">{fecha || "—"}</td>
                        <td className="p-2 text-right font-semibold">{fmt(monto)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-light-text-muted dark:text-dark-text-muted">
              No hay movimientos en este grupo.
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default DetalleGrupo;
