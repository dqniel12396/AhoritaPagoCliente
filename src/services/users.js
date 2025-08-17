// src/services/users.js
import { apiFetch } from "../utilities/Api";

const normalizeUser = (u = {}) => ({
  uid: u.uid || u._id || u.id || "",
  name: u.name || u.nombre || "",
  nickname: u.nickname || u.nick || "",
  email: u.email || "",
});

/**
 * Trae un usuario por ID. Intenta (en orden):
 *   1) GET /api/user/id?id=...
 *   2) POST /api/user/id   { id }
 *   3) GET  /api/user/id   { id }  (algunos servers lo aceptan)
 */
export const getUserById = async (id) => {
  const q = encodeURIComponent(id);

  // 1) GET con querystring
  try {
    const r = await apiFetch(`/api/user/id?id=${q}`, { method: "GET" });
    const u = r.user ?? r.data ?? r;
    if (u && (u.name || u.nickname || u.uid || u.id)) return normalizeUser(u);
  } catch { /* sigue */ }

  // 2) POST con body
  try {
    const r = await apiFetch(`/api/user/id`, {
      method: "POST",
      body: JSON.stringify({ id }),
    });
    const u = r.user ?? r.data ?? r;
    if (u && (u.name || u.nickname || u.uid || u.id)) return normalizeUser(u);
  } catch { /* sigue */ }

  // 3) GET con body (no estándar, pero tu Postman lo usa)
  try {
    const r = await apiFetch(`/api/user/id`, {
      method: "GET",
      body: JSON.stringify({ id }),
    });
    const u = r.user ?? r.data ?? r;
    if (u && (u.name || u.nickname || u.uid || u.id)) return normalizeUser(u);
  } catch { /* nada */ }

  return normalizeUser({ uid: id, name: "" });
};
