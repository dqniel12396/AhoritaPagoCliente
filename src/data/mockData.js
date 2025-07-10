// --- USUARIOS DE PRUEBA ---
export const USERS = {
  'user_daniel': {
    id: 'user_daniel',
    nombre: "Daniel",
    email: "daniel@ahoritapago.com",
    photo: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=daniel`,
  },
  'user_leon': {
    id: 'user_leon',
    nombre: "Leon",
    email: "leon@ahoritapago.com",
    photo: `https://api.dicebear.com/8.x/bottts-neutral/svg?seed=leon`,
  }
};

// --- GRUPOS ---
export const GROUPS = [
  {
    id: 'group_1',
    nombre: "Amigos de la Universidad",
    members: ['user_daniel', 'user_leon'] // IDs de los usuarios en este grupo
  },
  {
    id: 'group_2',
    nombre: "Asado del Sábado",
    members: ['user_daniel']
  }
];

// --- TRANSACCIONES ---
// Representan deudas individuales dentro de los grupos.
// `payer` = quien pagó (el acreedor)
// `debtor` = quien debe (el deudor)
export const TRANSACTIONS = [
  {
    id: 't1',
    groupId: 'group_1',
    payer: 'user_leon', // Leon pagó por Daniel
    debtor: 'user_daniel',
    amount: 10000,
    description: 'Cena del viernes'
  },
  {
    id: 't2',
    groupId: 'group_1',
    payer: 'user_daniel', // Daniel pagó por Leon
    debtor: 'user_leon',
    amount: 5000,
    description: 'Entradas al cine'
  }
];