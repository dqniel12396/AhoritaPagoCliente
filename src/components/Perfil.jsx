import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './common/Button';

const Perfil = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Implementar lógica de logout
    navigate('/login');
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Perfil</h1>
      <div className=" border border-primary p-6 rounded shadow max-w-md">
        <div className="flex items-center mb-4">
          <img src={user.photo} alt="Foto de perfil" className="w-16 h-16 rounded-full mr-4" />
          <div>
            <p className="font-bold">{user.nombre}</p>
            <p>{user.email}</p>
          </div>
        </div>
        <div className="mb-4">
          <p><strong>+Saldo a favor:</strong> {user.saldoFavor}</p>
          <p><strong>-Deuda:</strong> {user.debe}</p>
        </div>
        <Button onClick={handleLogout}>Salir</Button>
      </div>
    </div>
  );
};

export default Perfil;
