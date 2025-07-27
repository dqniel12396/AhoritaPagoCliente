import React, { useMemo } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/Authcontext';

const Historial = () => {
    const { transactions, users, groups } = useData();
    const { user: currentUser } = useAuth();

    const sortedTransactions = useMemo(() => {
        if (!transactions || !currentUser) return [];
        return transactions
            .filter(t => {
                const group = groups.find(g => g.id === t.groupId);
                const isMember = group?.members.includes(currentUser.id);
                // Muestra la transacción si soy el pagador, el receptor, o si es un gasto de grupo y soy miembro.
                return isMember && (t.from === currentUser.id || t.to === currentUser.id || t.to.startsWith('group_'));
            })
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [transactions, currentUser, groups]);

    const getUserName = (id) => users[id]?.nombre || 'Desconocido';
    const getGroupName = (id) => groups.find(g => g.id === id)?.nombre || 'Desconocido';

    return (
        <div className="p-4 md:p-6">
            <h1 className="text-3xl font-bold mb-6 text-light-text-base dark:text-dark-text-base">Historial de Transacciones</h1>
            {sortedTransactions.length > 0 ? (
                <ul className="space-y-4">
                    {sortedTransactions.map((t) => (
                        <li key={t.id} className="border border-light-border dark:border-dark-border p-4 rounded-lg bg-light-surface dark:bg-dark-surface shadow-md">
                            <p className="font-semibold text-light-text-base dark:text-dark-text-base">{t.description}</p>
                            <p className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                {(() => {
                                    const payer = getUserName(t.from);
                                    const receiver = getUserName(t.to);
                                    if (t.isLiquidation) return <>{payer} liquidó la deuda con {receiver} en "{getGroupName(t.groupId)}"</>;
                                    if (t.to.startsWith('group_')) return `${payer} pagó por el grupo en "${getGroupName(t.to)}"`;
                                    if (t.type === 'expense') return `${payer} pagó por ${receiver} en "${getGroupName(t.groupId)}"`;
                                    return `${payer} pagó a ${receiver} en "${getGroupName(t.groupId)}"`;
                                })()}
                            </p>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-xs bg-light-background dark:bg-dark-background px-2 py-1 rounded">{new Date(t.date).toLocaleDateString()}</span>
                                <p className={`font-bold ${t.type === 'payment' ? 'text-green-500' : 'text-red-500'}`}>${t.amount.toFixed(2)}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-center p-8 bg-light-surface dark:bg-dark-surface rounded-lg">No hay transacciones en tu historial.</p>
            )}
        </div>
    );
};

export default Historial;