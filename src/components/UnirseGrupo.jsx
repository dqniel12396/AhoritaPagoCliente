// src/components/UnirseGrupo.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "./common/Button";
import { joinGroup } from "../services/groups";

const UnirseGrupo = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr(null);

    const clean = code.trim();
    if (!clean) {
      setErr("Debes ingresar un código de invitación.");
      return;
    }

    setLoading(true);
    try {
      const group = await joinGroup(clean);
      const id = group._id || group.id || group.groupId;
      if (!id) throw new Error("El grupo no retornó un ID válido.");
      navigate(`/grupos/${id}`);
    } catch (e) {
      setErr(e.message || "No fue posible unirse al grupo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigate("/grupos")}
          className="p-2 rounded-full hover:bg-light-surface/50 dark:hover:bg-dark-surface/50 mr-4"
          aria-label="Volver a grupos"
        >
          <ArrowLeft className="text-light-text-base dark:text-dark-text-base" />
        </button>
        <h1 className="text-3xl font-bold text-light-text-base dark:text-dark-text-base">
          Unirse a un Grupo
        </h1>
      </div>

      <div className="bg-light-surface dark:bg-dark-surface p-6 rounded-lg shadow-md border border-light-border dark:border-dark-border max-w-md space-y-4">
        {err && (
          <div className="mb-2 p-3 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200">
            {err}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 text-sm">Código de invitación</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full p-3 border rounded bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
              placeholder="Ej: gbfzvd"
              autoFocus
            />
          </div>

          <Button type="submit" disabled={loading || !code.trim()}>
            {loading ? "Uniendo..." : "Unirse"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default UnirseGrupo;
