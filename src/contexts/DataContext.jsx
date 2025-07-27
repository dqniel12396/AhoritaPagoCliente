import React, { createContext, useState, useContext } from 'react';
import {
    USERS as initialUsers,
    GROUPS as initialGroups,
    TRANSACTIONS as initialTransactions,
    NOTIFICATIONS as initialNotifications
} from '../data/mockData';

const DataContext = createContext({
    users: {},
    groups: [],
    transactions: [],
    notifications: [],
    addTransaction: () => {},
    handleNotificationAction: () => {},
    requestLiquidation: () => {},
    applyCrossGroupPayment: () => {},
    deleteNotification: () => {},
    clearAllNotifications: () => {},
    addGroup: () => {},
});

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const [users, setUsers] = useState(initialUsers);
    const [groups, setGroups] = useState(initialGroups);
    const [transactions, setTransactions] = useState(initialTransactions);
    const [notifications, setNotifications] = useState(initialNotifications);

    const addTransaction = (newExpense) => {
        const { monto, descripcion, grupoId, pagadorId, allMembers, debtors: selectedDebtors } = newExpense;
        const group = groups.find(g => g.id === grupoId);
        if (!group) return;

        const finalDebtors = allMembers ? group.members.filter(id => id !== pagadorId) : selectedDebtors;
        if (finalDebtors.length === 0) return;
        
        const amountPerPerson = monto / (finalDebtors.length + 1);

        const newTransactions = finalDebtors.map(debtorId => ({
            id: `t_${Date.now()}_${Math.random()}`,
            groupId: grupoId,
            from: pagadorId,
            to: debtorId,
            amount: amountPerPerson,
            description: descripcion,
            date: new Date().toISOString().split('T')[0],
            type: 'expense',
        }));

        setTransactions(prev => [...prev, ...newTransactions]);
    };

    const addGroup = (groupData) => {
        const { nombre, members } = groupData;
        const newGroup = {
            id: `group_${Date.now()}`,
            nombre,
            members, 
        };
        setGroups(prev => [...prev, newGroup]);
    };

    const requestLiquidation = (liquidationInfo) => {
        const { fromUser, toUser, group, debtAmount } = liquidationInfo;
        const newNotification = {
            id: `n_${Date.now()}`,
            userId: toUser.id,
            fromId: fromUser.id,
            type: 'liquidation_request',
            data: {
                groupName: group.nombre,
                groupId: group.id,
                amount: Math.abs(debtAmount)
            },
            message: `${fromUser.nombre} quiere liquidar la deuda de $${Math.abs(debtAmount).toFixed(2)} en "${group.nombre}".`,
            status: 'pending'
        };
        setNotifications(prev => [newNotification, ...prev]);
    };
    
    // --- ✅ FUNCIÓN DE LIQUIDACIÓN DEFINITIVA ---
    const handleNotificationAction = (notification, accept) => {
        if (accept && notification.type === 'liquidation_request') {
            const { fromId: payerId, userId: receiverId, data } = notification;
            const { groupId, groupName, amount } = data;

            // 1. Prepara la transacción del pago que se mostrará en el historial.
            const paymentTransaction = {
                id: `t_${Date.now()}_${Math.random()}`, // ID único y robusto
                from: payerId,
                to: receiverId,
                groupId: groupId,
                amount: amount,
                description: `Liquidación en "${groupName}"`,
                type: 'payment',
                date: new Date().toISOString().split('T')[0],
                isLiquidation: true, // Bandera para identificarla fácilmente
            };
            
            // 2. Actualiza el estado de las transacciones.
            setTransactions(prev => {
                // Marca todas las deudas anteriores entre estas dos personas como 'settled'.
                const updatedTransactions = prev.map(t => {
                    const isBetweenParties = (t.from === payerId && t.to === receiverId) || (t.from === receiverId && t.to === payerId);
                    const isGroupExpenseInvolvingParties = t.to.startsWith('group_') && (t.from === payerId || t.from === receiverId);

                    if (t.groupId === groupId && (isBetweenParties || isGroupExpenseInvolvingParties)) {
                        return { ...t, settled: true };
                    }
                    return t;
                });
                
                // 3. Devuelve las transacciones actualizadas Y la nueva transacción de pago.
                return [...updatedTransactions, paymentTransaction];
            });
        }

        // --- El resto de la función para notificaciones de feedback no cambia ---
        const fromUser = users[notification.fromId];
        const toUser = users[notification.userId];

        if (fromUser && toUser) {
            const feedbackNotification = {
                id: `n${Date.now()}-feedback`,
                userId: fromUser.id,
                fromId: toUser.id,
                type: accept ? 'liquidation_accepted' : 'liquidation_rejected',
                data: {
                    groupName: notification.data.groupName,
                    amount: notification.data.amount,
                },
                message: `${toUser.nombre} ha ${accept ? 'aceptado' : 'rechazado'} tu solicitud de liquidación de $${notification.data.amount.toFixed(2)} en "${notification.data.groupName}".`,
                status: 'read'
            };
            setNotifications(prev => [feedbackNotification, ...prev]);
        }
        
        setNotifications(prev => prev.map(n =>
            n.id === notification.id ? { ...n, status: accept ? 'accepted' : 'rejected' } : n
        ));
    };
    
    const applyCrossGroupPayment = (paymentInfo) => {
        const { payingUser, receivingUser, sourceGroup, targetGroup, amount } = paymentInfo;

        const paymentInTargetGroup = {
            id: `t${Date.now()}-target`,
            groupId: targetGroup.id,
            from: payingUser.id,
            to: receivingUser.id,
            amount: amount,
            description: `Abono con saldo del grupo "${sourceGroup.nombre}"`,
            date: new Date().toISOString().split('T')[0],
            type: 'payment',
        };

        const paymentInSourceGroup = {
            id: `t${Date.now()}-source`,
            groupId: sourceGroup.id,
            from: receivingUser.id,
            to: payingUser.id,
            amount: amount,
            description: `Saldo aplicado a deuda en "${targetGroup.nombre}"`,
            date: new Date().toISOString().split('T')[0],
            type: 'payment',
        };

        setTransactions(prev => [...prev, paymentInTargetGroup, paymentInSourceGroup]);
    };

    const deleteNotification = (notificationId) => {
        setNotifications(prev => prev.filter(n => n.id !== notificationId));
    };

    const clearAllNotifications = () => {
        setNotifications(prev => prev.filter(n => n.status === 'pending'));
    };

    const value = {
        users,
        groups,
        transactions,
        notifications,
        addTransaction,
        handleNotificationAction,
        requestLiquidation,
        applyCrossGroupPayment,
        deleteNotification,
        clearAllNotifications,
        addGroup,
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};