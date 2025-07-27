// --- USUARIOS (Sin cambios) ---
export const USERS = {
    'user_daniel': { id: 'user_daniel', nombre: "Daniel", email: "daniel@ahoritapago.com", photo: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=daniel` },
    'user_leon': { id: 'user_leon', nombre: "Leon", email: "leon@ahoritapago.com", photo: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=leon` },
    'user_camilo': { id: 'user_camilo', nombre: "Camilo", email: "camilo@ahoritapago.com", photo: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=camilo` }
};

// --- GRUPOS (Todos los miembros en ambos grupos para cubrir todos los casos) ---
export const GROUPS = [
    { id: 'group_1', nombre: "Amigos de la Universidad", members: ['user_daniel', 'user_leon', 'user_camilo'] },
    { id: 'group_2', nombre: "Viaje a la Playa", members: ['user_daniel', 'user_leon', 'user_camilo'] }
];

// --- TRANSACCIONES (Se mantienen las de Leon y se añade el nuevo escenario) ---
export const TRANSACTIONS = [
    // --- Escenario original con Leon ---
    { from: 'user_leon', to: 'group_1', amount: 12000, description: 'Pizzas para todos', type: 'expense', date: '2025-07-11', groupId: 'group_1' },
    { from: 'user_daniel', to: 'group_1', amount: 3000, description: 'Gaseosas', type: 'expense', date: '2025-07-11', groupId: 'group_1' },
    { from: 'user_leon', to: 'user_daniel', amount: 5000, description: 'Hotel', type: 'expense', date: '2025-07-10', groupId: 'group_2' },
    { from: 'user_camilo', to: 'user_daniel', amount: 2000, description: 'Abono de la salida pasada', type: 'payment', date: '2025-07-10', groupId: 'group_1' },

    // --- ✅ Nuevo Escenario para probar ABONAR entre Daniel y Camilo ---
    // 1. Daniel debe a Camilo en el Grupo 1
    { 
        from: 'user_camilo', 
        to: 'user_daniel', 
        amount: 2000, 
        description: 'Entradas para el cine', 
        type: 'expense', 
        date: '2025-07-20', 
        groupId: 'group_1' 
    },
    // 2. Camilo debe a Daniel en el Grupo 2 (Este es el saldo a favor que Daniel usará)
    { 
        from: 'user_daniel', 
        to: 'user_camilo', 
        amount: 3000, 
        description: 'Gasolina para el viaje', 
        type: 'expense', 
        date: '2025-07-22', 
        groupId: 'group_2' 
    }
].map((t, i) => ({ ...t, id: `t${i + 1}` })); // Asignar IDs únicos automáticamente

// --- NOTIFICACIONES (Se mantienen las originales) ---
export const NOTIFICATIONS = [
    {
        id: 'n1',
        userId: 'user_daniel',
        fromId: 'user_leon',
        type: 'payment_request',
        data: {
            groupId: 'group_1',
            amount: 1000,
            relatedDebtDescription: 'Pizzas para todos'
        },
        message: 'Leon te ha enviado una solicitud de abono de $1000.',
        status: 'pending'
    },
    {
        id: 'n2',
        userId: 'user_daniel',
        fromId: 'user_camilo',
        type: 'group_invite',
        data: { groupName: 'Proyecto Final' },
        message: 'Camilo te ha invitado al grupo "Proyecto Final".',
        status: 'pending'
    }
];