// src/components/Perfil.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/Authcontext';
import Button from './common/Button';
import { Camera } from 'lucide-react';

const Perfil = () => {
  const { user, loading } = useAuth();

  // Estado del formulario (inicial vacío, y luego sincroniza con user)
  const [isEditing, setIsEditing] = useState(false);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');

  // Cuando cambie el user del contexto, sincronizamos
  useEffect(() => {
    if (user) {
      setNombre(user.name ?? user.nombre ?? '');
      setEmail(user.email ?? '');
    }
  }, [user]);

  if (loading) return null;         // o un skeleton si prefieres
  if (!user) return null;

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Guardando datos (demo):", { nombre, email });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setNombre(user.name ?? user.nombre ?? '');
    setEmail(user.email ?? '');
    setIsEditing(false);
  };

  const photo = user.photoURL || user.photo || ''; // opcional

  return (
    <div className="flex flex-col items-center w-full">
      <h1 className="text-3xl font-bold mb-8 text-light-text-base dark:text-dark-text-base">
        Perfil de Usuario
      </h1>

      <div className="w-full max-w-2xl p-6 sm:p-8 rounded-xl shadow-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
        <form onSubmit={handleSave}>
          <div className="flex flex-col items-center text-center mb-8">
            <div className="relative mb-4">
              <div className="w-32 h-32 rounded-full border-4 border-light-primary dark:border-dark-primary overflow-hidden flex items-center justify-center bg-black/10 dark:bg-white/10">
                {photo ? (
                  <img src={photo} alt="Perfil" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-sm opacity-70">Perfil</span>
                )}
              </div>
              {isEditing && (
                <button
                  type="button"
                  className="absolute bottom-0 right-0 bg-light-primary dark:bg-dark-primary text-white p-2 rounded-full hover:bg-light-accent dark:hover:bg-dark-accent transition-colors"
                  aria-label="Cambiar foto"
                >
                  <Camera size={20} />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-light-text-muted dark:text-dark-text-muted mb-1">
                Nombre Completo
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={!isEditing}
                className="w-full p-3 rounded-lg border text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent transition-colors disabled:bg-light-background/50 dark:disabled:bg-dark-background/50 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-light-text-muted dark:text-dark-text-muted mb-1">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={!isEditing}
                className="w-full p-3 rounded-lg border text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border focus:ring-2 focus:ring-light-accent dark:focus:ring-dark-accent transition-colors disabled:bg-light-background/50 dark:disabled:bg-dark-background/50 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row justify-end space-y-4 sm:space-y-0 sm:space-x-4">
            {isEditing ? (
              <>
                <Button type="button" onClick={handleCancel}
                  className="bg-transparent !text-light-text-muted dark:!text-dark-text-muted !border-light-border dark:!border-dark-border hover:!bg-gray-200 dark:hover:!bg-gray-700">
                  Cancelar
                </Button>
                <Button type="submit">Guardar Cambios</Button>
              </>
            ) : (
              <Button type="button" onClick={() => setIsEditing(true)}>Editar Perfil</Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Perfil;
