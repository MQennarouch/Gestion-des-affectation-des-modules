import type { Professeur, Module, Specialite, Semestre, Filiere } from "../types";

const BASE = "/api";

const ADMIN_TOKEN_KEY = "admin_token";

function getAdminToken() {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

function clearAdminToken() {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore
  }
}

function notifyAdminAuthChanged() {
  try {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new Event("admin-auth-changed"));
  } catch {
    // ignore
  }
}

async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const token = getAdminToken();
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    if (res.status === 401) {
      clearAdminToken();
      notifyAdminAuthChanged();
    }
    throw new Error(err.error || "Erreur API");
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  getProfesseurs: () => fetchApi<Professeur[]>(`${BASE}/professeurs`),
  getModules: () => fetchApi<Module[]>(`${BASE}/modules`),

  adminLogin: (data: { username: string; password: string }) =>
    fetchApi<{ token: string }>(`${BASE}/admin/login`, { method: "POST", body: JSON.stringify(data) }),
  adminLogout: () => fetchApi<void>(`${BASE}/admin/logout`, { method: "POST" }),

  createProfesseur: (data: { id: string; nom: string; prenom: string; specialite: Specialite }) =>
    fetchApi<Professeur>(`${BASE}/professeurs`, { method: "POST", body: JSON.stringify(data) }),
  updateProfesseur: (id: string, data: { nom?: string; prenom?: string; specialite?: Specialite }) =>
    fetchApi<Professeur>(`${BASE}/professeurs/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteProfesseur: (id: string) =>
    fetchApi<void>(`${BASE}/professeurs/${id}`, { method: "DELETE" }),

  createModule: (data: {
    id: string;
    code: string;
    nom: string;
    semestre: Semestre;
    filiere: Filiere;
    heures: number;
    professeurId?: string;
  }) => fetchApi<Module>(`${BASE}/modules`, { method: "POST", body: JSON.stringify(data) }),
  updateModule: (
    id: string,
    data: Partial<{ code: string; nom: string; semestre: Semestre; filiere: Filiere; heures: number; professeurId: string | null }>
  ) => fetchApi<Module>(`${BASE}/modules/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteModule: (id: string) =>
    fetchApi<void>(`${BASE}/modules/${id}`, { method: "DELETE" }),
  setAffectation: (moduleId: string, professeurId: string | null) =>
    fetchApi<Module>(`${BASE}/modules/${moduleId}/affectation`, {
      method: "PATCH",
      body: JSON.stringify({ professeurId }),
    }),
};
