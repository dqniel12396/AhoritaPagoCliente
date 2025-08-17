// src/utilities/Api.js
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
// Por si algún día cambian a Bearer, puedes poner en .env.local: VITE_AUTH_PREFIX="Bearer "
// Ahora lo dejamos vacío porque tu backend NO lo usa.
const AUTH_PREFIX = import.meta.env.VITE_AUTH_PREFIX || ""; // "" ó "Bearer "

function getSafeToken() {
  const raw = localStorage.getItem("token");
  if (!raw || raw === "undefined" || raw === "null") return null;
  return raw;
}

export const apiFetch = async (endpoint, options = {}) => {
  const token = getSafeToken();
  const fullUrl = `${BASE_URL}${endpoint}`;

  const baseHeaders = { "Content-Type": "application/json" };
  if (token) baseHeaders.Authorization = `${AUTH_PREFIX}${token}`; // <<--- SIN Bearer
  const finalHeaders = { ...baseHeaders, ...(options.headers || {}) };

  console.log("[apiFetch] URL:", fullUrl);
  console.log("[apiFetch] Método:", options.method || "GET");
  console.log("[apiFetch] Headers:", finalHeaders);
  if (options.body) {
    try { console.log("[apiFetch] Body (objeto):", JSON.parse(options.body)); }
    catch { console.log("[apiFetch] Body (texto):", options.body); }
  }

  const res = await fetch(fullUrl, { ...options, headers: finalHeaders });
  const raw = await res.text();
  let data; try { data = raw ? JSON.parse(raw) : {}; } catch { data = { raw }; }

  console.log("[apiFetch] Status:", res.status);
  console.log("[apiFetch] Respuesta:", data);

  if (res.status === 401) localStorage.removeItem("token");
  if (!res.ok) throw new Error(data?.message || data?.error || raw || "Error en la petición");
  return data;
};
