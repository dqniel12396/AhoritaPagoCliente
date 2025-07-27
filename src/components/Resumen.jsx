import React from 'react';
import { useAuth } from '../contexts/Authcontext';
import { useData } from '../contexts/DataContext';

const Resumen = () => {
    const { user: currentUser, isAuthLoading } = useAuth();
    const { transactions, groups, users } = useData();

    if (isAuthLoading || !transactions || !groups || !users) {
        return <p className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">Cargando resumen...</p>;
    }
    if (!currentUser) return null;

    const misDeudas = [];
    const meDeben = [];

    // --- LÓGICA DE CÁLCULO COMPLETAMENTE CORREGIDA ---
    transactions.forEach(t => {
        // Ignoramos los pagos/abonos para el resumen de deudas, solo contamos gastos
        if (t.type !== 'expense') return;

        // --- Caso 1: Gasto Grupal ---
        if (t.to.startsWith('group_')) {
            const group = groups.find(g => g.id === t.to);
            if (!group || !group.members.includes(currentUser.id)) return;

            const amountPerPerson = t.amount / group.members.length;

            if (t.from === currentUser.id) {
                // Yo pagué, así que los otros miembros del grupo me deben.
                group.members.forEach(memberId => {
                    if (memberId !== currentUser.id) {
                        meDeben.push({
                            ...t,
                            id: `${t.id}-${memberId}`,
                            amount: amountPerPerson,
                            description: `${t.description} (a ${users[memberId]?.nombre})`
                        });
                    }
                });
            } else if (group.members.includes(t.from)) {
                // Otro miembro del grupo pagó, así que yo le debo mi parte.
                misDeudas.push({
                    ...t,
                    amount: amountPerPerson,
                    description: `${t.description} (de ${users[t.from]?.nombre})`
                });
            }
        }
        // --- Caso 2: Gasto Directo entre dos personas ---
        else {
            if (t.to === currentUser.id && t.from !== currentUser.id) {
                // Alguien pagó algo directamente por mí. Yo le debo.
                misDeudas.push(t);
            } else if (t.from === currentUser.id && t.to !== currentUser.id) {
                // Yo pagué por alguien directamente. Me debe.
                meDeben.push(t);
            }
        }
    });

    const getGroupName = (groupId) => groups.find(g => g.id === groupId)?.nombre || 'Directo';

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">Resumen de Cuentas</h1>

            {/* Tabla de Deudas (Lo que debo) */}
            <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-red-500">Mis Deudas</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                        <thead>
                            <tr className="border-b border-light-border dark:border-dark-border">
                                <th className="p-2 font-semibold">Descripción</th>
                                <th className="p-2 font-semibold">Grupo</th>
                                <th className="p-2 font-semibold">Fecha</th>
                                <th className="p-2 text-right font-semibold">Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            {misDeudas.length > 0 ? misDeudas.map(deuda => (
                                <tr key={deuda.id}>
                                    <td className="p-2">{deuda.description}</td>
                                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">{getGroupName(deuda.groupId)}</td>
                                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">{deuda.date}</td>
                                    <td className="p-2 text-right font-semibold text-red-500">${deuda.amount.toFixed(2)}</td>
                                </tr>
                            )) : (
                                <tr><td colSpan="4" className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">No tienes deudas pendientes.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Tabla de Saldo a Favor (Lo que me deben) */}
            <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-green-500">Me Deben</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[600px]">
                        <thead>
                            <tr className="border-b border-light-border dark:border-dark-border">
                                <th className="p-2 font-semibold">Descripción</th>
                                <th className="p-2 font-semibold">Grupo</th>
                                <th className="p-2 font-semibold">Fecha</th>
                                <th className="p-2 text-right font-semibold">Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            {meDeben.length > 0 ? meDeben.map(saldo => (
                                <tr key={saldo.id}>
                                    <td className="p-2">{saldo.description}</td>
                                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">{getGroupName(saldo.groupId)}</td>
                                    <td className="p-2 text-light-text-muted dark:text-dark-text-muted">{saldo.date}</td>
                                    <td className="p-2 text-right font-semibold text-green-500">${saldo.amount.toFixed(2)}</td>
                                </tr>
                            )) : (
                                <tr><td colSpan="4" className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">Nadie te debe dinero.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Resumen;