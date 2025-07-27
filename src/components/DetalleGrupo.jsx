import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/Authcontext';
import { useData } from '../contexts/DataContext';
import Button from './common/Button';
import AbonarModal from './AbonarModal';

const DetalleGrupo = () => {
    const { groupId } = useParams();
    const { user: currentUser } = useAuth();
    const { groups, users, transactions, requestLiquidation, notifications } = useData();
    const [abonarInfo, setAbonarInfo] = useState(null);
    const [feedbackMessage, setFeedbackMessage] = useState('');

    const group = useMemo(() => groups.find(g => g.id === groupId), [groups, groupId]);

    const memberBalances = useMemo(() => {
    if (!group || !currentUser || !transactions) return {};

    const balances = {};
    group.members
        .filter(memberId => memberId !== currentUser.id)
        .forEach(memberId => {
            balances[memberId] = { meDebe: 0, yoDebo: 0 };
        });

    transactions
        .filter(t => t.groupId === groupId && !t.settled && !t.isLiquidation)
        .forEach(t => {
            if (t.type === 'expense') {
                // Lógica de gastos de grupo (sin cambios)
                if (t.to.startsWith('group_')) {
                    const amountPerPerson = t.amount / group.members.length;
                    group.members.forEach(memberId => {
                        if (memberId === currentUser.id) return;
                        if (t.from === currentUser.id && balances[memberId]) balances[memberId].meDebe += amountPerPerson;
                        else if (t.from === memberId && balances[memberId]) balances[memberId].yoDebo += amountPerPerson;
                    });
                } 
                // Lógica de gastos directos (sin cambios)
                else {
                    if (t.from === currentUser.id && balances[t.to]) balances[t.to].meDebe += t.amount;
                    else if (t.to === currentUser.id && balances[t.from]) balances[t.from].yoDebo += t.amount;
                }
            } 
            // --- ✅ LÓGICA DE PAGOS MEJORADA ---
            else if (t.type === 'payment') {
                // Si OTRO miembro me pagó a MÍ
                if (t.to === currentUser.id && balances[t.from]) {
                    const paymentAmount = t.amount;
                    const debtTheyOwedMe = balances[t.from].meDebe;
                    
                    // Si el pago es menor o igual a lo que me debían
                    if (paymentAmount <= debtTheyOwedMe) {
                        balances[t.from].meDebe -= paymentAmount;
                    } else {
                        // Si me pagaron de más (sobrepago)
                        const overpayment = paymentAmount - debtTheyOwedMe;
                        balances[t.from].meDebe = 0; // Su deuda conmigo es cero
                        balances[t.from].yoDebo += overpayment; // Ahora yo les debo el excedente
                    }
                } 
                // Si YO le pagué a OTRO miembro
                else if (t.from === currentUser.id && balances[t.to]) {
                    const paymentAmount = t.amount;
                    const debtIOwedThem = balances[t.to].yoDebo;

                    if (paymentAmount <= debtIOwedThem) {
                        balances[t.to].yoDebo -= paymentAmount;
                    } else {
                        const overpayment = paymentAmount - debtIOwedThem;
                        balances[t.to].yoDebo = 0;
                        balances[t.to].meDebe += overpayment;
                    }
                }
            }
        });

    // Calcula el balance final (sin cambios)
    Object.keys(balances).forEach(memberId => {
        const b = balances[memberId];
        b.balanceFinal = b.meDebe - b.yoDebo;
    });

    return balances;

}, [group, currentUser, transactions]);

    const handleLiquidarClick = (member, group, total) => {
        requestLiquidation({ fromUser: currentUser, toUser: member, group: group, debtAmount: total });
        setFeedbackMessage(`¡Solicitud de liquidación enviada a ${member.nombre}!`);
        setTimeout(() => setFeedbackMessage(''), 5000);
    };

    const filteredHistory = transactions.filter(t => t.groupId === groupId).sort((a, b) => new Date(b.date) - new Date(a.date));

    if (!group) return <div className="p-8 text-center">Grupo no encontrado.</div>;

    return (
        <>
            <div className="space-y-10 p-4 md:p-6">
                {/* --- SECCIÓN DE BALANCES --- */}
                <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                        <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">{group.nombre}</h1>
                        <div className="flex space-x-2">
                            <Button className="!py-2 !px-4 text-sm">Invitar Persona</Button>
                            <Button className="!py-2 !px-4 text-sm !bg-red-500/80 hover:!bg-red-500">Salir del Grupo</Button>
                        </div>
                    </div>

                    {feedbackMessage && (
                        <div className="bg-blue-500/20 text-blue-700 dark:text-blue-300 p-3 rounded-md text-center text-sm mb-4 transition-opacity duration-300">
                            {feedbackMessage}
                        </div>
                    )}

                    <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg shadow-md overflow-x-auto">
                        <table className="w-full text-left min-w-[600px]">
                            <thead className="border-b border-light-border dark:border-dark-border">
                                <tr>
                                    <th className="p-3 font-semibold">Miembro</th>
                                    <th className="p-3 text-right font-semibold">Me Debe (Total)</th>
                                    <th className="p-3 text-right font-semibold">Yo Debo (Total)</th>
                                    <th className="p-3 text-right font-semibold">Balance Final</th>
                                    <th className="p-3 text-center font-semibold">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.keys(memberBalances).length > 0 ? Object.entries(memberBalances).map(([memberId, balanceData]) => {
                                    const member = users[memberId];
                                    if (!member) return null;
                                    
                                    const { meDebe, yoDebo, balanceFinal } = balanceData;
                                    const balanceColor = balanceFinal > 0 ? 'text-green-500' : balanceFinal < 0 ? 'text-red-500' : 'text-light-text-muted dark:text-dark-text-muted';

                                    const hasPendingLiquidation = notifications.some(
                                        n => n.type === 'liquidation_request' &&
                                             n.status === 'pending' &&
                                             n.fromId === currentUser.id &&
                                             n.userId === memberId &&
                                             n.data.groupId === groupId
                                    );

                                    return (
                                        <tr key={memberId} className="border-b border-light-border dark:border-dark-border last:border-b-0">
                                            <td className="p-3 font-medium text-light-text-base dark:text-dark-text-base">{member.nombre}</td>
                                            <td className="p-3 text-right text-green-500">${meDebe.toFixed(2)}</td>
                                            <td className="p-3 text-right text-red-500">${yoDebo.toFixed(2)}</td>
                                            <td className={`p-3 text-right font-bold ${balanceColor}`}>
                                                {balanceFinal > 0 ? '+' : ''}${balanceFinal.toFixed(2)}
                                            </td>
                                            <td className="p-3 flex justify-center space-x-3">
                                                <button
                                                    onClick={() => handleLiquidarClick(member, group, balanceFinal)}
                                                    disabled={balanceFinal >= 0 || hasPendingLiquidation}
                                                    className="text-xs font-bold text-light-primary dark:text-dark-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    {hasPendingLiquidation ? 'PENDIENTE' : 'LIQUIDAR'}
                                                </button>
                                                <button
                                                    onClick={() => setAbonarInfo({
                                                        creditorId: member.id,
                                                        debtAmount: balanceFinal,
                                                        groupId: group.id
                                                    })}
                                                    disabled={balanceFinal >= 0}
                                                    className="text-xs font-bold text-light-accent dark:text-dark-accent hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    ABONAR
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                }) : (
                                    <tr>
                                        <td colSpan="5" className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">No hay otros miembros en este grupo.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* --- SECCIÓN DE HISTORIAL --- */}
                <div>
                    <h2 className="text-2xl font-bold mb-4 text-light-text-base dark:text-dark-text-base">Historial del Grupo</h2>
                    <div className="bg-light-surface dark:bg-dark-surface p-4 rounded-lg shadow-md overflow-x-auto">
                        <table className="w-full text-left min-w-[600px]">
                            <thead className="border-b border-light-border dark:border-dark-border">
                                <tr>
                                    <th className="p-3 font-semibold">Descripción</th>
                                    <th className="p-3 font-semibold">Fecha</th>
                                    <th className="p-3 font-semibold">Transacción</th>
                                    <th className="p-3 text-right font-semibold">Monto</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredHistory.length > 0 ? filteredHistory.map(t => {
                                    const payerName = <span className="font-medium text-light-text-base dark:text-dark-text-base">{users[t.from]?.nombre}</span>;
                                    return (
                                        <tr key={t.id} className="border-b border-light-border dark:border-dark-border last:border-b-0 text-sm">
                                            <td className="p-3 text-light-text-base dark:text-dark-text-base">{t.description}</td>
                                            <td className="p-3 text-light-text-muted dark:text-dark-text-muted">{t.date}</td>
                                            <td className="p-3 text-light-text-muted dark:text-dark-text-muted">
                                                {(() => {
                                                    const receiverName = <span className="font-medium text-light-text-base dark:text-dark-text-base">{users[t.to]?.nombre}</span>;
                                                    if (t.isLiquidation) return <>{payerName} liquidó la deuda con {receiverName}</>;
                                                    if (t.to.startsWith('group_')) return <>{payerName} pagó por el grupo</>;
                                                    if (t.type === 'expense') return <>{payerName} pagó por {receiverName}</>;
                                                    if (t.type === 'payment') return <>{payerName} abonó a {receiverName}</>;
                                                })()}
                                            </td>
                                            <td className={`p-3 text-right font-bold ${t.type === 'payment' ? 'text-blue-500' : 'text-light-text-base dark:text-dark-text-base'}`}>
                                                ${t.amount.toFixed(2)}
                                            </td>
                                        </tr>
                                    );
                                }) : (
                                    <tr><td colSpan="4" className="text-center p-4 text-light-text-muted dark:text-dark-text-muted">No hay transacciones en este grupo.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {abonarInfo && <AbonarModal debtInfo={abonarInfo} onClose={() => setAbonarInfo(null)} />}
        </>
    );
};

export default DetalleGrupo;