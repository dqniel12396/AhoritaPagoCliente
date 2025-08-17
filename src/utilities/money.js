// src/utilities/money.js
export const formatCOP = (value, { symbol = true } = {}) => {
  const num = Number(value) || 0;
  const formatted = new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(num);
  return symbol ? `$${formatted}` : formatted;
};
