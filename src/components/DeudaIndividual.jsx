import React, { useState, useEffect } from 'react';
import Button from './common/Button';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/Authcontext';

const DeudaIndividual = () => {
    const { users, groups, addTransaction } = useData();
    const { user } = useAuth();
    
    // Estados para los campos del formulario
    const [monto, setMonto] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [selectedGroup, setSelectedGroup] = useState(groups[0]?.id || '');
    const [successMessage, setSuccessMessage] = useState('');

    // Estados para la selección de miembros
    const [allMembers, setAllMembers] = useState(true);
    const [selectedDebtors, setSelectedDebtors] = useState([]);

    // Efecto para resetear la selección de miembros si cambia el grupo
    useEffect(() => {
        setAllMembers(true);
        setSelectedDebtors([]);
    }, [selectedGroup]);

    // Función para manejar la selección de un miembro individual
    const handleMemberToggle = (memberId) => {
        setSelectedDebtors(prev => 
            prev.includes(memberId) 
                ? prev.filter(id => id !== memberId)
                : [...prev, memberId]
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!monto || !descripcion || !selectedGroup || !user) {
            alert("Por favor, completa todos los campos.");
            return;
        }
        if (!allMembers && selectedDebtors.length === 0) {
            alert("Debes seleccionar al menos un deudor si no incluyes a todos.");
            return;
        }

        addTransaction({
            monto: parseFloat(monto),
            descripcion,
            grupoId: selectedGroup,
            pagadorId: user.id,
            allMembers,
            debtors: selectedDebtors
        });

        // Limpiar formulario y mostrar mensaje de éxito
        setSuccessMessage('¡Gasto registrado con éxito!');
        setMonto('');
        setDescripcion('');
        setSelectedDebtors([]);
        setAllMembers(true);
        setTimeout(() => setSuccessMessage(''), 3000); // Ocultar mensaje después de 3 segundos
    };

    // Obtener los miembros del grupo seleccionado (excluyendo al usuario actual)
    const currentGroupMembers = groups.find(g => g.id === selectedGroup)?.members.filter(id => id !== user.id) || [];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-light-text-base dark:text-dark-text-base">
                Registrar Nuevo Gasto
            </h1>

            {successMessage && (
                <div className="bg-green-500/20 text-green-700 dark:text-green-300 p-3 rounded-md text-center text-sm mb-4">
                    {successMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} className="max-w-lg bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border">
                
                {/* --- SECCIÓN ORIGINAL DEL FORMULARIO --- */}
                <div className="space-y-6">
                    <div>
                        <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">Grupo</label>
                        <select
                            value={selectedGroup}
                            onChange={(e) => setSelectedGroup(e.target.value)}
                            className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
                        >
                            {groups.map(group => (
                                <option key={group.id} value={group.id}>{group.nombre}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">Monto</label>
                        <input
                            type="number"
                            value={monto}
                            onChange={(e) => setMonto(e.target.value)}
                            className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
                            placeholder="0.00"
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">Descripción</label>
                        <textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="w-full p-3 border rounded text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
                            placeholder="Ej. Compra en el supermercado"
                        />
                    </div>
                </div>

                {/* --- NUEVA SECCIÓN PARA SELECCIONAR MIEMBROS (INTEGRADA) --- */}
                <div className="mt-6">
                    <label className="block mb-2 text-light-text-muted dark:text-dark-text-muted">¿Para quién es el gasto?</label>
                    <div className="flex items-center space-x-2 bg-light-background dark:bg-dark-background p-3 rounded-lg">
                        <input
                            type="checkbox"
                            id="all-members"
                            checked={allMembers}
                            onChange={(e) => setAllMembers(e.target.checked)}
                            className="h-4 w-4 rounded border-gray-300 text-light-primary focus:ring-light-primary"
                        />
                        <label htmlFor="all-members" className="text-light-text-base dark:text-dark-text-base">
                            Todos los integrantes del grupo
                        </label>
                    </div>

                    {!allMembers && (
                        <div className="mt-4 pl-4 border-l-2 border-light-primary/50 dark:border-dark-primary/50 space-y-2">
                            <p className="text-sm text-light-text-muted dark:text-dark-text-muted">Selecciona quiénes deben pagar:</p>
                            {currentGroupMembers.map(memberId => (
                                <div key={memberId} className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        id={`member-${memberId}`}
                                        checked={selectedDebtors.includes(memberId)}
                                        onChange={() => handleMemberToggle(memberId)}
                                        className="h-4 w-4 rounded border-gray-300"
                                    />
                                    <label htmlFor={`member-${memberId}`} className="text-light-text-base dark:text-dark-text-base">
                                        {users[memberId]?.nombre}
                                    </label>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="mt-8">
                    <Button type="submit">Agregar Gasto</Button>
                </div>
            </form>
        </div>
    );
};

export default DeudaIndividual;