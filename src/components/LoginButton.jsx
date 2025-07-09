import React, { useContext } from 'react';
import { AuthContext } from '../contexts/Authcontext';

const LogoutButton = () => {
  const { logout } = useContext(AuthContext);

  return (
    <button
      onClick={logout}
      className="bg-red-500 text-white p-2 rounded hover:bg-red-700 transition"
    >
      Cerrar Sesión
    </button>
  );
};

export default LogoutButton;
