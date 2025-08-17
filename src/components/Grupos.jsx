// src/components/Grupos.jsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from './common/Button';
import { listGroups } from '../services/groups';

const Grupos = () => {
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoading(true);
        const gs = await listGroups(); // GET /api/group/mygroups
        if (alive) setGroups(gs);
      } catch (e) {
        if (alive) setErr(e.message || "No se pudieron cargar los grupos.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4 text-light-text-base dark:text-dark-text-base">Grupos</h1>

      <div className="flex space-x-4 mb-8">
        <Button onClick={() => navigate("/crear-grupo")}>Crear Grupo</Button>
        <Button onClick={() => navigate("/unirse-grupo")}>Unirse a Grupo</Button>
      </div>

      {loading && <div className="p-4">Cargando...</div>}
      {err && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">{err}</div>
      )}

      {!loading && !err && (
        <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border">
          {groups.length === 0 ? (
            <div className="text-center text-light-text-muted dark:text-dark-text-muted">
              Aún no perteneces a ningún grupo.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-8 text-center">
              {groups.map((g) => {
                const id = g._id || g.id || g.groupId;
                return (
                  <Link to={`/grupos/${id}`} key={id} className="flex flex-col items-center group cursor-pointer">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 bg-red-500 dark:bg-red-700 rounded-full flex flex-col justify-center items-center text-white p-2 shadow-lg transform transition-transform group-hover:scale-110">
                      <span className="font-bold text-base leading-tight block w-full px-1 truncate">
                        {g.name || g.nombre}
                      </span>
                      <span className="text-xs mt-1">
                        {(g.members?.length ?? g.membersCount ?? 0)} integrantes
                      </span>
                    </div>
                    <span className="mt-3 font-semibold text-light-primary dark:text-dark-primary hover:underline">
                      VER DETALLE
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Grupos;
