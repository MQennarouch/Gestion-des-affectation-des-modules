import { useState, useEffect, useCallback } from "react";
import type { Professeur, Module } from "../types";
import { api } from "./client";

export function useData() {
  const [professeurs, setProfesseurs] = useState<Professeur[]>([]);
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [profs, mods] = await Promise.all([api.getProfesseurs(), api.getModules()]);
      setProfesseurs(profs);
      setModules(mods);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur chargement");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    professeurs,
    modules,
    loading,
    error,
    refresh: load,
    setProfesseurs,
    setModules,
  };
}
