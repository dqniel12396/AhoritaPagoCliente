import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import Button from './common/Button';
import { X } from 'lucide-react'; // Importamos el ícono para el botón de cierre

const NotificacionModal = ({ notification, onClose }) => {
    const { handleNotificationAction, groups, users } = useData();
    const [rejectionReason, setRejectionReason] = useState('');

    const group = groups.find(g => g.id === notification.data.groupId);
    const fromUser = users[notification.fromId];

    // --- FUNCIÓN CORREGIDA ---
    // Ahora solo pasamos los dos argumentos que la función en DataContext espera.
    const handleAction = (accept) => {
        handleNotificationAction(notification, accept);
        onClose();
    };

    // Lógica para personalizar el texto del modal
    const isLiquidation = notification.type === 'liquidation_request';
    const modalTitle = isLiquidation ? "Confirmar Liquidación" : "Detalle de Abono";
    const primaryActionText = isLiquidation ? "Confirmar Pago Recibido" : "Aceptar Abono";
    const descriptionText = isLiquidation 
      ? `Por favor, confirma que has recibido el pago completo de`
      : `La solicitud de abono es por`;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-2xl w-full max-w-md relative">
                
                {/* --- BOTÓN 'X' PARA CERRAR EL MODAL --- */}
                <button 
                    onClick={onClose} 
                    className="absolute top-3 right-3 p-1 rounded-full text-light-text-muted dark:text-dark-text-muted hover:bg-light-background dark:hover:bg-dark-background"
                    aria-label="Cerrar modal"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold mb-6 text-light-primary dark:text-dark-primary">{modalTitle}</h2>
                <div className="space-y-4 text-light-text-base dark:text-dark-text-base">
                    <p><strong>De:</strong> {fromUser?.nombre}</p>
                    <p><strong>Grupo:</strong> {group?.nombre}</p>
                    <p>{descriptionText} <span className="text-xl text-blue-500 font-bold">${notification.data.amount.toFixed(2)}</span></p>
                    
                    {/* El campo para el motivo del rechazo sigue aquí por si lo necesitas en el futuro */}
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-light-text-muted dark:text-dark-text-muted">Motivo del rechazo (opcional)</label>
                        <textarea 
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            className="w-full mt-1 p-2 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
                            rows="2"
                        />
                    </div>
                </div>
                <div className="mt-6 flex justify-end space-x-4">
                    <Button onClick={() => handleAction(false)} className="bg-transparent !text-red-500 !border-red-500 hover:!bg-red-500 hover:!text-white">Rechazar</Button>
                    <Button onClick={() => handleAction(true)}>{primaryActionText}</Button>
                </div>
            </div>
        </div>
    );
};

export default NotificacionModal;