// src/services/payments.js
import { apiFetch } from "../utilities/Api";

// Normaliza una fila del backend a una forma estable para el frontend
const normalizeRow = (row = {}) => ({
  id: row._id || row.id || null,
  description: String(row.description ?? row.note ?? ""),
  group: String(row.group ?? row.groupName ?? ""),
  date: row.date || row.debtDate || row.createdAt || null,
  amount: Number(row.amount ?? row.value ?? 0),
  with: row.with ?? row.counterparty ?? null,
});

/** Resumen financiero del usuario autenticado */
export const getPaymentSummary = async () => {
  const res = await apiFetch("/api/payment/summary", { method: "GET" });
  const s = res?.summary ?? res?.data?.summary ?? res;

  const debts = (Array.isArray(s?.debts) ? s.debts : []).map(normalizeRow);
  const credits = (Array.isArray(s?.credits) ? s.credits : []).map(normalizeRow);
  return { debts, credits };
};

/**
 * Historial/deudas de un grupo POR CÓDIGO.
 * GET /api/payment/group?groupCode=XXXX
 * Devuelve el array `debts` del backend (cada item trae `creditor` y `debtor[]` con nombre/nickname/uid).
 */
export const getGroupDebts = async ({ groupCode, groupId }) => {
  const qs = new URLSearchParams();
  if (groupCode) qs.set("groupCode", String(groupCode).trim());
  if (!groupCode && groupId) qs.set("groupId", String(groupId).trim());

  const url = `/api/payment/group?${qs.toString()}`;

  // 🔎 LOG: qué estamos enviando
  console.log("[getGroupDebts] ->", {
    url,
    groupCode,
    groupId,
  });

  const res = await apiFetch(url, { method: "GET" });

  // 🔎 LOG: qué responde el backend
  console.log("[getGroupDebts] <- response:", res);

  const arr = res.debts ?? res.data?.debts ?? res.items ?? res ?? [];
  return Array.isArray(arr) ? arr : [];
};

/** (Opcional) Totales desde el summary */
export const getPaymentTotals = async () => {
  const { debts, credits } = await getPaymentSummary();
  const debo = debts.reduce((a, x) => a + (x.amount || 0), 0);
  const meDeben = credits.reduce((a, x) => a + (x.amount || 0), 0);
  return { debo, meDeben };
};
