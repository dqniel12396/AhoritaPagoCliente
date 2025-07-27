import React, { useState, useMemo } from 'react';
import { useAuth } from '../contexts/Authcontext';
import { useData } from '../contexts/DataContext';
import Button from './common/Button';

const AbonarModal = ({ debtInfo, onClose }) => {
    const { user: currentUser } = useAuth();
    const { groups, transactions, users, applyCrossGroupPayment } = useData();

    const availableFunds = useMemo(() => {
        const funds = [];
        transactions.forEach(t => {
            // ----- AQUÍ ESTÁ LA CORRECCIÓN -----
            // Buscamos gastos donde YO (currentUser) pagué por mi ACREEDOR (creditorId).
            // Esto representa un saldo A MI FAVOR con esa persona.
            if (t.type === 'expense' && t.from === currentUser.id && t.to === debtInfo.creditorId) {
                const group = groups.find(g => g.id === t.groupId);
                funds.push({ ...t, groupName: group?.nombre });
            }
        });
        return funds;
    }, [transactions, currentUser, debtInfo.creditorId]);

   const [selectedFundId, setSelectedFundId] = useState(availableFunds[0]?.id || '');

    const handleConfirm = () => {
        const sourceDebt = availableFunds.find(f => f.id === selectedFundId);
        if (!sourceDebt) {
            alert("Por favor, selecciona un saldo a favor para abonar.");
            return;
        }

        const amountToApply = Math.min(Math.abs(debtInfo.debtAmount), sourceDebt.amount);

        applyCrossGroupPayment({
            payingUser: currentUser,
            receivingUser: users[debtInfo.creditorId],
            sourceGroup: groups.find(g => g.id === sourceDebt.groupId),
            targetGroup: groups.find(g => g.id === debtInfo.groupId),
            amount: amountToApply
        });

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-2xl w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-4">Abonar Deuda</h2>
                <p className="mb-6">Estás a punto de abonar a la deuda de <span className="font-bold">${Math.abs(debtInfo.debtAmount).toFixed(2)}</span> con <span className="font-bold">{users[debtInfo.creditorId]?.nombre}</span>.</p>
                
                <h3 className="font-semibold mb-2">Usar mi saldo a favor de:</h3>
                {availableFunds.length > 0 ? (
                    <div className="space-y-2">
                        {availableFunds.map(fund => (
                            <label key={fund.id} className="flex items-center p-3 rounded-lg bg-light-background dark:bg-dark-background cursor-pointer">
                                <input
                                    type="radio"
                                    name="fundSource"
                                    value={fund.id}
                                    checked={selectedFundId === fund.id}
                                    onChange={(e) => setSelectedFundId(e.target.value)}
                                    className="mr-3"
                                />
                                <div>
                                    <p><strong>${fund.amount.toFixed(2)}</strong> por "{fund.description}"</p>
                                    <p className="text-sm text-light-text-muted dark:text-dark-text-muted">en el grupo "{fund.groupName}"</p>
                                </div>
                            </label>
                        ))}
                    </div>
                ) : (
                    <p className="text-center p-4 bg-light-background dark:bg-dark-background rounded-lg">No tienes saldos a favor con esta persona.</p>
                )}
                
                <div className="mt-8 flex justify-end space-x-4">
                    <Button onClick={onClose} className="bg-transparent !text-light-text-muted dark:!text-dark-text-muted !border-light-border dark:!border-dark-border hover:!bg-gray-200 dark:hover:!bg-gray-700">Cancelar</Button>
                    <Button onClick={handleConfirm} disabled={availableFunds.length === 0}>Confirmar Abono</Button>
                </div>
            </div>
        </div>
    );
};

export default AbonarModal;