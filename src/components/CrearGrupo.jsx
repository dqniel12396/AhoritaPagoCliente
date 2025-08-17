import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "./common/Button";
import { createGroup } from "../services/groups";

const CrearGrupo = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [created, setCreated] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);
    setCreated(null);

    const n = name.trim();
    if (!n) return setErr("El nombre es obligatorio.");

    setLoading(true);
    try {
      const resp = await createGroup(n);     // POST /api/group
      const group = resp.group ?? resp;      // normaliza {group} o plano
      console.log("[CrearGrupo] resp:", group);

      setCreated(group);                     // muestra código si existe

      const id = group._id || group.id || group.groupId;
      if (id) {
        navigate(`/grupos/${id}`);           // ir al detalle del grupo
      } else {
        navigate("/grupos");                 // fallback
      }
    } catch (e) {
      setErr(e.message || "No fue posible crear el grupo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate("/grupos")}
          className="p-2 rounded-full hover:bg-light-surface/50 dark:hover:bg-dark-surface/50 mr-4"
          aria-label="Volver a grupos"
        >
          <ArrowLeft />
        </button>
        <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">
          Crear nuevo grupo
        </h1>
      </div>

      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border max-w-lg">
        {err && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">
            {err}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm text-light-text-muted dark:text-dark-text-muted">
              Nombre del grupo
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded border text-light-text-base dark:text-dark-text-base bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
              placeholder="Ej: Viaje a la playa"
            />
          </div>

          <div className="pt-2">
            <Button type="submit" disabled={loading}>
              {loading ? "Creando..." : "Crear grupo"}
            </Button>
          </div>
        </form>

        {created?.code && (
          <div className="mt-6 text-sm text-light-text-muted dark:text-dark-text-muted">
            Código para invitar:{" "}
            <span className="font-semibold text-light-text-base dark:text-dark-text-base">
              {created.code}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CrearGrupo;
