// src/contexts/Authcontext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "../utilities/Api";

const STORAGE_USER = "auth_user";
const STORAGE_TOKEN = "token";

// Activa logs solo en dev (cambia a true si quieres forzar)
const DEBUG = import.meta.env?.DEV === true;

const safeGetToken = () => {
  const raw = localStorage.getItem(STORAGE_TOKEN);
  if (!raw || raw === "undefined" || raw === "null") return null;
  return raw;
};
const safeGetUser = () => {
  const raw = localStorage.getItem(STORAGE_USER);
  if (!raw || raw === "undefined" || raw === "null") return null;
  try { return JSON.parse(raw); } catch { localStorage.removeItem(STORAGE_USER); return null; }
};

const decodeJwt = (t) => {
  try { return JSON.parse(atob(t.split(".")[1])); } catch { return null; }
};

export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const persist = (userObj, token) => {
    if (!userObj || !token) return;
    setUser(userObj);
    localStorage.setItem(STORAGE_USER, JSON.stringify(userObj));
    localStorage.setItem(STORAGE_TOKEN, token);
  };

  const clear = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_USER);
    localStorage.removeItem(STORAGE_TOKEN);
  };

  // 🔄 Leer perfil actual desde la API y LOGUEAR
  const refreshProfile = async () => {
    try {
      const profile = await apiFetch("/api/user"); // tu endpoint de perfil
      if (DEBUG) console.log("[Auth] /api/user ->", profile);
      setUser(profile);
      localStorage.setItem(STORAGE_USER, JSON.stringify(profile));
      return profile;
    } catch (e) {
      if (DEBUG) console.warn("[Auth] error leyendo perfil:", e);
      throw e;
    }
  };

  // REGISTER: crea usuario y luego login para obtener token
  const register = async ({ name, email, password, nickname }) => {
    await apiFetch("/api/user", {
      method: "POST",
      body: JSON.stringify({ name, email, password, nickname }),
    });
    return await login({ email, password });
  };

  // LOGIN: { token } -> guarda token -> GET /api/user para perfil
  const login = async ({ email, password }) => {
    const resp = await apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (DEBUG) console.log("[Auth] login resp:", resp);

    const token = resp.token ?? resp.accessToken ?? resp.jwt ?? null;
    if (!token) throw new Error("La API no retornó token en el login.");

    // Logs de token y payload
    if (DEBUG) {
      console.log("[Auth] token:", token);
      console.log("[Auth] token payload:", decodeJwt(token));
    }

    // Guardar token primero para que apiFetch añada Authorization en /api/user
    localStorage.setItem(STORAGE_TOKEN, token);

    // Cargar perfil real (y loguearlo dentro de refreshProfile)
    const profile = await refreshProfile();

    // Persistir ambos
    persist(profile, token);
    return profile;
  };

  const logout = () => clear();

  // Restaurar sesión al cargar + refrescar perfil si hay token (para ver logs siempre)
  useEffect(() => {
    const u = safeGetUser();
    const t = safeGetToken();
    if (u && t) setUser(u);
    setLoading(false);
    if (t) {
      // no bloquea la UI: solo refresca y loguea en segundo plano
      refreshProfile().catch(() => {});
    }
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: !!safeGetToken(), // basta con token
    register,
    login,
    logout,
    refreshProfile, // por si quieres llamarlo desde la UI
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
