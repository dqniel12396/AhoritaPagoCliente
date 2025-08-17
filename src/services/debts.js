// src/services/debts.js
import { apiFetch } from "../utilities/Api";

export const createDebt = async ({ description, value, debtor, group }) => {
  const res = await apiFetch("/api/debt", {
    method: "POST",
    body: JSON.stringify({
      description: String(description || "").trim(),
      value: Number(value),
      debtor,
      group,
    }),
  });
  return res.debt ?? res.data ?? res;
};

export const listDebtsByGroup = async (groupId) => {
  const q = encodeURIComponent(groupId);
  try {
    const res = await apiFetch(`/api/debts?group=${q}`, { method: "GET" });
    if (Array.isArray(res)) return res;
    return res.debts ?? res.data ?? res.items ?? [];
  } catch (e1) {
    try {
      const res2 = await apiFetch(`/api/debt?group=${q}`, { method: "GET" });
      if (Array.isArray(res2)) return res2;
      return res2.debts ?? res2.data ?? res2.items ?? [];
    } catch (e2) {
      console.warn("[debts] listDebtsByGroup error:", e1?.message || e1, e2?.message || e2);
      return [];
    }
  }
};

// 👇 esta línea es la clave
export default { createDebt, listDebtsByGroup };
