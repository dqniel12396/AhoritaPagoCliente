import { apiFetch } from "../utilities/Api";

export const listNotifications = async () => {
  try {
    const res = await apiFetch("/api/notifications", { method: "GET" });
    if (Array.isArray(res)) return res;
    return res.notifications ?? res.data ?? [];
  } catch {
    return [];
  }
};

export const removeNotification = async (id) => {
  try {
    await apiFetch(`/api/notifications/${id}`, { method: "DELETE" });
  } catch {}
};

export const clearReadNotifications = async () => {
  try {
    await apiFetch(`/api/notifications/clear-read`, { method: "POST" });
  } catch {}
};

// 👇 Ajusta si tus rutas son otras (por ejemplo /api/debt/:id/accept)
export const acceptNotification = async (id, body = {}) => {
  const res = await apiFetch(`/api/notifications/${id}/accept`, {
    method: "POST",
    body: JSON.stringify(body),
  });
  return res.notification ?? res.data ?? res;
};

export const rejectNotification = async (id, body = {}) => {
  const res = await apiFetch(`/api/notifications/${id}/reject`, {
    method: "POST",
    body: JSON.stringify(body),
  });
  return res.notification ?? res.data ?? res;
};
