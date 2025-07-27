import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import Button from './common/Button';
import { Bell, Trash2 } from 'lucide-react';
import NotificacionModal from './NotificacionModal';

const Notificaciones = () => {
  const { notifications, deleteNotification, clearAllNotifications } = useData();
  const [viewingNotif, setViewingNotif] = useState(null);

  // Comprueba si hay notificaciones que no estén pendientes (para habilitar el botón de limpiar)
  const hasArchivedNotifications = notifications.some(n => n.status !== 'pending');

  return (
    <>
      <div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">
            Notificaciones
          </h1>
          <Button 
            onClick={clearAllNotifications}
            disabled={!hasArchivedNotifications}
            className="!py-2 !px-4 text-sm !bg-gray-500/80 hover:!bg-gray-600 disabled:!bg-gray-500/20 disabled:cursor-not-allowed"
          >
            Limpiar Vistas
          </Button>
        </div>
        
        <div className="space-y-4">
          {notifications.length > 0 ? notifications.map(notif => (
            <div 
              key={notif.id} 
              className={`p-4 rounded-lg flex items-center justify-between shadow-md border transition-opacity ${notif.status !== 'pending' 
                ? 'opacity-60 bg-light-surface/50 dark:bg-dark-surface/50' 
                : 'bg-light-surface dark:bg-dark-surface border-light-border dark:border-dark-border'
              }`}
            >
              <div className="flex items-center flex-grow min-w-0">
                <Bell className="mr-4 text-light-accent dark:text-dark-accent flex-shrink-0" />
                <div className="flex-grow">
                  <p className="text-light-text-base dark:text-dark-text-base truncate">{notif.message}</p>
                  <p className={`text-sm font-semibold capitalize ${
                    notif.status === 'pending' ? 'text-yellow-500' :
                    notif.status === 'accepted' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {notif.status}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                {notif.status === 'pending' && (
                  <button onClick={() => setViewingNotif(notif)} className="font-bold text-sm text-light-primary dark:text-dark-primary hover:underline">
                    VER
                  </button>
                )}
                <button onClick={() => deleteNotification(notif.id)} className="p-2 rounded-full hover:bg-red-500/20" aria-label="Borrar notificación">
                  <Trash2 className="text-red-500" size={18} />
                </button>
              </div>
            </div>
          )) : (
            <div className="text-center p-8 bg-light-surface dark:bg-dark-surface rounded-lg">
                <p className="text-light-text-muted dark:text-dark-text-muted">No tienes notificaciones.</p>
            </div>
          )}
        </div>
      </div>

      {viewingNotif && <NotificacionModal notification={viewingNotif} onClose={() => setViewingNotif(null)} />}
    </>
  );
};

export default Notificaciones;