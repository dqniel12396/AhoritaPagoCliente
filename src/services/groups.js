// src/services/groups.js
import { apiFetch } from "../utilities/Api";

/** Crea un grupo. El owner se infiere del token. */
export const createGroup = async (name) => {
  const res = await apiFetch("/api/group", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
  return res.group || res.data || res;
};

/** Lista los grupos del usuario autenticado. */
export const listGroups = async () => {
  const res = await apiFetch("/api/group/mygroups", { method: "GET" });
  if (Array.isArray(res)) return res;
  return res.groups || res.data || [];
};

/**
 * Detalle del grupo por ID (tolerante a rutas sing/plural).
 * - Primero /api/group/:id
 * - Luego  /api/groups/:id
 */
export const getGroup = async (id) => {
  try {
    const r = await apiFetch(`/api/group/${id}`, { method: "GET" });
    return r.group || r.data || r;
  } catch {
    const r2 = await apiFetch(`/api/groups/${id}`, { method: "GET" });
    return r2.group || r2.data || r2;
  }
};

/** Unirse a un grupo (por code o por id) */
export const joinGroup = async (payload) => {
  // payload puede ser { code } o { groupId }
  const res = await apiFetch("/api/groups/join", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return res.group || res.data || res;
};

/* ----------  MEMBERS / INTEGRANTES  ---------- */

const normalizeMember = (m = {}) => {
  // Algunas APIs envían { user: {...} }
  const u = m.user || m;
  return {
    uid: u.uid || u._id || u.id || u.userId || u.memberId || "",
    name: u.name || u.nombre || u.fullName || "",
    nickname: u.nickname || u.nick || u.alias || "",
    email: u.email || "",
  };
};

/**
 * Trae los integrantes de un grupo y los normaliza a:
 *   { uid, name, nickname, email }
 *
 * Ejemplos:
 *   await getGroupMembers("67e583...");              // por id
 *   await getGroupMembers("0ypIYE", { by: "code" }); // por código (si tu API lo soporta)
 */
export const getGroupMembers = async (idOrCode, opts = {}) => {
  if (!idOrCode) return [];
  const by = opts.by === "code" ? "code" : "id";
  const val = encodeURIComponent(String(idOrCode));

  const urls =
    by === "code"
      ? [
          // solo si tu backend lo soporta
          `/api/group/members?groupCode=${val}`,
        ]
      : [
          // por ID (prioridad)
          `/api/group/${val}/members`,
          `/api/groups/${val}/members`,
          `/api/group/members?groupId=${val}`,
          `/api/groups/members?groupId=${val}`,
        ];

  for (const url of urls) {
    try {
      const res = await apiFetch(url, { method: "GET" });
      let arr = res.members ?? res.data?.members ?? res.items ?? res;

      // Si vienen solo uids (strings), conviértelos a objetos mínimos
      if (Array.isArray(arr) && typeof arr[0] === "string") {
        return arr.map((uid) => normalizeMember({ uid }));
      }

      if (Array.isArray(arr)) return arr.map(normalizeMember);
    } catch {
      // intenta la siguiente ruta
    }
  }
  return [];
};
