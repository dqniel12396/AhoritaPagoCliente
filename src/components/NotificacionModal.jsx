import React, { useState, useMemo } from "react";
import Button from "./common/Button";
import { X } from "lucide-react";
import { acceptNotification, rejectNotification } from "../services/notifications";

/**
 * Props:
 * - notification: objeto de la API
 * - onClose: () => void
 * - onResolved?: (id: string, newStatus: "accepted" | "rejected") => void   // opcional, para que el padre actualice la lista
 */
const NotificacionModal = ({ notification, onClose, onResolved }) => {
  const [rejectionReason, setRejectionReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const id = notification?.id || notification?._id;
  const status = (notification?.status ?? "pending").toLowerCase();
  const isLiquidation = (notification?.type ?? "").toLowerCase() === "liquidation_request";

  // Campos “amables” con fallback por si la API aún no trae nombres
  const fromName = notification?.fromName
    ?? notification?.from?.name
    ?? notification?.from?.nickname
    ?? notification?.fromId?.slice?.(0, 6)
    ?? "Usuario";

  const groupName = notification?.groupName
    ?? notification?.data?.groupName
    ?? notification?.data?.group
    ?? notification?.data?.groupId?.slice?.(0, 6)
    ?? "Grupo";

  const amount = useMemo(() => {
    const val = notification?.data?.amount ?? notification?.amount ?? 0;
    const num = Number(val) || 0;
    return num.toFixed(2);
  }, [notification]);

  const modalTitle = isLiquidation ? "Confirmar Liquidación" : "Detalle de Notificación";
  const primaryActionText = isLiquidation ? "Confirmar Pago Recibido" : "Aceptar";

  const doAccept = async () => {
    if (!id) return;
    setLoading(true); setErr(null);
    try {
      await acceptNotification(id, {}); // añade campos si tu API los requiere
      onResolved?.(id, "accepted");
      onClose();
    } catch (e) {
      setErr(e.message || "No fue posible aceptar la notificación.");
    } finally {
      setLoading(false);
    }
  };

  const doReject = async () => {
    if (!id) return;
    setLoading(true); setErr(null);
    try {
      await rejectNotification(id, { reason: rejectionReason || undefined });
      onResolved?.(id, "rejected");
      onClose();
    } catch (e) {
      setErr(e.message || "No fue posible rechazar la notificación.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-2xl w-full max-w-md relative border border-light-border dark:border-dark-border">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full text-light-text-muted dark:text-dark-text-muted hover:bg-light-background dark:hover:bg-dark-background"
          aria-label="Cerrar modal"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-6 text-light-primary dark:text-dark-primary">
          {modalTitle}
        </h2>

        {err && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">
            {err}
          </div>
        )}

        <div className="space-y-4 text-light-text-base dark:text-dark-text-base">
          <p><strong>De:</strong> {fromName}</p>
          <p><strong>Grupo:</strong> {groupName}</p>
          {amount > 0 && (
            <p>
              Monto:{" "}
              <span className="text-xl text-blue-500 font-bold">${amount}</span>
            </p>
          )}

          {/* Motivo rechazo (opcional) */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-light-text-muted dark:text-dark-text-muted">
              Motivo del rechazo (opcional)
            </label>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full mt-1 p-2 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
              rows="2"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-4">
          <Button
            type="button"
            onClick={doReject}
            disabled={loading || status !== "pending"}
            className="bg-transparent !text-red-500 !border-red-500 hover:!bg-red-500 hover:!text-white disabled:opacity-60"
          >
            Rechazar
          </Button>
          <Button
            type="button"
            onClick={doAccept}
            disabled={loading || status !== "pending"}
          >
            {primaryActionText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificacionModal;
