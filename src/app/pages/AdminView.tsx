import React, { useEffect, useState } from "react";
import { useData } from "../api/useData";
import { api } from "../api/client";
import type { Professeur, Module, Specialite, Semestre, Filiere } from "../types";
import { ProfesseursList } from "../components/ProfesseursList";
import { ModulesManager } from "../components/ModulesManager";
import { ChargeHoraireView } from "../components/ChargeHoraireView";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { Skeleton } from "../components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { CircleAlert, Plus, Pencil, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";

const SPECIALITES: Specialite[] = [
  "Programmation",
  "Base de données",
  "Réseaux",
  "Sécurité",
  "Cloud",
  "IA & Machine Learning",
  "Développement Web",
  "Systèmes",
  "Architecture",
];
const SEMESTRES: Semestre[] = ["S1", "S2", "S3", "S4", "S5", "S6"];
const FILIERES: Filiere[] = [
  "Génie Informatique",
  "Ingénierie des systèmes informatiques et technologies web",
  "Cyber sécurité et technologies cloud",
];

const NONE_VALUE = "__none__";

const ADMIN_TOKEN_KEY = "admin_token";

function readAdminToken() {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

function AdminLogin({ onLoggedIn }: { onLoggedIn: (token: string) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError("Veuillez saisir votre nom d'utilisateur et votre mot de passe.");
      return;
    }

    setSubmitting(true);
    try {
      const { token } = await api.adminLogin({ username, password });
      window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
      onLoggedIn(token);
      toast.success("Connexion admin reussie");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erreur";
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-indigo-900 to-amber-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo/Icon section */}
        <div className="text-center mb-8">
          <div className="mx-auto w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Espace Administration</h1>
          <p className="text-amber-200">Connectez-vous pour accéder au panneau de gestion</p>
        </div>

        {/* Login form card */}
        <div className="rounded-xl border bg-white/95 backdrop-blur shadow-2xl p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-slate-900">Connexion Administrateur</h2>
            <p className="text-sm text-slate-600">Accès réservé au personnel autorisé</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="admin-username" className="text-slate-700 font-medium">Nom d'utilisateur</Label>
              <Input
                id="admin-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="Entrez votre identifiant"
                required
                className="h-11"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="admin-password" className="text-slate-700 font-medium">Mot de passe</Label>
              <Input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Entrez votre mot de passe"
                required
                className="h-11"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-11 bg-amber-600 hover:bg-amber-700 text-white font-medium shadow-lg transition-all duration-200 hover:shadow-xl" 
              disabled={submitting}
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Connexion en cours...
                </span>
              ) : "Se connecter"}
            </Button>
          </form>

          {error ? (
            <Alert variant="destructive" className="border-red-200 bg-red-50">
              <CircleAlert className="h-4 w-4 text-red-600" />
              <AlertTitle className="text-red-800">Échec de connexion</AlertTitle>
              <AlertDescription className="text-red-700">{error}</AlertDescription>
            </Alert>
          ) : null}

          <div className="pt-4 border-t border-slate-200">
            <Button asChild variant="ghost" className="w-full text-slate-600 hover:text-slate-900">
              <Link to="/" className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Retour à l'accueil
              </Link>
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-amber-200 text-sm">
          <p>© 2024 Système de Gestion - Tous droits réservés</p>
        </div>
      </div>
    </div>
  );
}

export function AdminView() {
  const [token, setToken] = useState<string | null>(null);
  const {
    professeurs,
    modules,
    loading,
    error,
    refresh,
    setProfesseurs,
    setModules,
  } = useData();

  useEffect(() => {
    const savedToken = readAdminToken();
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  const handleLogout = () => {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
    setToken(null);
    toast.success("Déconnexion réussie");
  };

  const [profDialog, setProfDialog] = useState<"add" | "edit" | null>(null);
  const [moduleDialog, setModuleDialog] = useState<"add" | "edit" | null>(null);
  const [profEdit, setProfEdit] = useState<Professeur | null>(null);
  const [moduleEdit, setModuleEdit] = useState<Module | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ type: "prof" | "module"; id: string; label: string } | null>(null);

  const [profForm, setProfForm] = useState({ id: "", nom: "", prenom: "", specialite: "" as Specialite | "" });
  const [moduleForm, setModuleForm] = useState({
    id: "",
    code: "",
    nom: "",
    semestre: "" as Semestre | "",
    filiere: "" as Filiere | "",
    heures: 45,
    professeurId: NONE_VALUE,
  });

  const handleAffectation = async (moduleId: string, professeurId: string) => {
    try {
      await api.setAffectation(moduleId, professeurId);
      const mod = await api.getModules();
      setModules(mod);
      const prof = professeurs.find((p) => p.id === professeurId);
      const m = mod.find((x) => x.id === moduleId);
      if (m && prof) toast.success(`Module "${m.nom}" affecté à ${prof.prenom} ${prof.nom}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erreur");
    }
  };

  const openAddProf = () => {
    setProfForm({ id: "", nom: "", prenom: "", specialite: "" });
    setProfEdit(null);
    setProfDialog("add");
  };
  const openEditProf = (p: Professeur) => {
    setProfEdit(p);
    setProfForm({ id: p.id, nom: p.nom, prenom: p.prenom, specialite: p.specialite });
    setProfDialog("edit");
  };
  const saveProf = async () => {
    if (profDialog === "add") {
      if (!profForm.id || !profForm.nom || !profForm.prenom || !profForm.specialite) {
        toast.error("Tous les champs sont requis");
        return;
      }
      try {
        await api.createProfesseur({
          id: profForm.id,
          nom: profForm.nom,
          prenom: profForm.prenom,
          specialite: profForm.specialite as Specialite,
        });
        toast.success("Professeur ajouté");
        setProfDialog(null);
        refresh();
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Erreur");
      }
    } else {
      if (!profEdit) return;
      try {
        await api.updateProfesseur(profEdit.id, {
          nom: profForm.nom,
          prenom: profForm.prenom,
          specialite: profForm.specialite as Specialite,
        });
        toast.success("Professeur mis à jour");
        setProfDialog(null);
        refresh();
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Erreur");
      }
    }
  };

  const openAddModule = () => {
    setModuleForm({
      id: "",
      code: "",
      nom: "",
      semestre: "",
      filiere: "",
      heures: 45,
      professeurId: NONE_VALUE,
    });
    setModuleEdit(null);
    setModuleDialog("add");
  };
  const openEditModule = (m: Module) => {
    setModuleEdit(m);
    setModuleForm({
      id: m.id,
      code: m.code,
      nom: m.nom,
      semestre: m.semestre,
      filiere: m.filiere,
      heures: m.heures,
      professeurId: m.professeurId || NONE_VALUE,
    });
    setModuleDialog("edit");
  };
  const saveModule = async () => {
    if (moduleDialog === "add") {
      if (!moduleForm.id || !moduleForm.code || !moduleForm.nom || !moduleForm.semestre || !moduleForm.filiere) {
        toast.error("id, code, nom, semestre et filière sont requis");
        return;
      }
      try {
        await api.createModule({
          id: moduleForm.id,
          code: moduleForm.code,
          nom: moduleForm.nom,
          semestre: moduleForm.semestre as Semestre,
          filiere: moduleForm.filiere as Filiere,
          heures: moduleForm.heures,
          professeurId: (moduleForm.professeurId && moduleForm.professeurId !== NONE_VALUE) ? moduleForm.professeurId : undefined,
        });
        toast.success("Module ajouté");
        setModuleDialog(null);
        refresh();
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Erreur");
      }
    } else {
      if (!moduleEdit) return;
      try {
        await api.updateModule(moduleEdit.id, {
          code: moduleForm.code,
          nom: moduleForm.nom,
          semestre: moduleForm.semestre as Semestre,
          filiere: moduleForm.filiere as Filiere,
          heures: moduleForm.heures,
          professeurId: (moduleForm.professeurId && moduleForm.professeurId !== NONE_VALUE) ? moduleForm.professeurId : null,
        });
        toast.success("Module mis à jour");
        setModuleDialog(null);
        refresh();
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Erreur");
      }
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.type === "prof") {
        await api.deleteProfesseur(deleteTarget.id);
        toast.success("Professeur supprimé");
      } else {
        await api.deleteModule(deleteTarget.id);
        toast.success("Module supprimé");
      }
      setDeleteTarget(null);
      refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erreur");
    }
  };


  if (loading) {
    return (
      <div className="size-full bg-background overflow-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
            <Skeleton className="h-9 w-96 bg-white/20" />
            <Skeleton className="h-5 w-80 mt-2 bg-white/20" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!token) {
    return <AdminLogin onLoggedIn={setToken} />;
  }

  if (error) {
    return (
      <div className="size-full bg-background overflow-auto p-6">
        <Alert variant="destructive">
          <CircleAlert className="h-4 w-4" />
          <AlertTitle>Erreur de chargement</AlertTitle>
          <AlertDescription>
            {error}. Vérifiez que le serveur est démarré (npm run server).
          </AlertDescription>
        </Alert>
        <Button asChild className="mt-4">
          <Link to="/">Retour</Link>
        </Button>
      </div>
    );
  }

  const professeursAvecCharge = professeurs;

  return (
    <div className="size-full bg-background overflow-auto">
      <div className="bg-gradient-to-r from-amber-600 to-orange-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl">Administration – Gestion des données</h1>
              <p className="text-amber-100">
                Ajouter, modifier ou supprimer professeurs et modules
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleLogout} variant="secondary" size="sm">
                Déconnexion
              </Button>
              <Button asChild variant="secondary" size="sm">
                <Link to="/">Vue utilisateur (lecture seule)</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 space-y-6">
        <Tabs defaultValue="modules" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md h-11">
            <TabsTrigger value="modules">Modules</TabsTrigger>
            <TabsTrigger value="professeurs">Professeurs</TabsTrigger>
            <TabsTrigger value="charges">Charges horaires</TabsTrigger>
          </TabsList>

          <TabsContent value="modules" className="mt-6 space-y-4">
            <div className="flex justify-end">
              <Button onClick={openAddModule}>
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un module
              </Button>
            </div>
            <ModulesManager
              modules={modules}
              professeurs={professeursAvecCharge}
              onAffectation={handleAffectation}
              onEditModule={openEditModule}
              onDeleteModule={(m) => setDeleteTarget({ type: "module", id: m.id, label: m.nom })}
            />
          </TabsContent>

          <TabsContent value="professeurs" className="mt-6 space-y-4">
            <div className="flex justify-end">
              <Button onClick={openAddProf}>
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un professeur
              </Button>
            </div>
            <div className="space-y-3">
              {professeursAvecCharge.map((prof) => (
                <div
                  key={prof.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-white"
                >
                  <div className="flex-1">
                    <p className="font-semibold">PR. {prof.nom} {prof.prenom}</p>
                    <p className="text-sm text-muted-foreground">{prof.specialite} – {prof.chargeHoraire}h</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEditProf(prof)}>
                      <Pencil className="h-4 w-4 mr-1" /> Modifier
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive"
                      onClick={() => setDeleteTarget({ type: "prof", id: prof.id, label: `${prof.nom} ${prof.prenom}` })}
                    >
                      <Trash2 className="h-4 w-4 mr-1" /> Supprimer
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="charges" className="mt-6">
            <ChargeHoraireView
              professeurs={professeursAvecCharge}
              modules={modules}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog Ajout/Edit Professeur */}
      <Dialog open={profDialog !== null} onOpenChange={(o) => !o && setProfDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{profDialog === "add" ? "Ajouter un professeur" : "Modifier le professeur"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Id</Label>
              <Input
                value={profForm.id}
                onChange={(e) => setProfForm((f) => ({ ...f, id: e.target.value }))}
                placeholder="ex: p11"
                disabled={profDialog === "edit"}
              />
            </div>
            <div className="grid gap-2">
              <Label>Nom</Label>
              <Input
                value={profForm.nom}
                onChange={(e) => setProfForm((f) => ({ ...f, nom: e.target.value }))}
                placeholder="Nom"
              />
            </div>
            <div className="grid gap-2">
              <Label>Prénom</Label>
              <Input
                value={profForm.prenom}
                onChange={(e) => setProfForm((f) => ({ ...f, prenom: e.target.value }))}
                placeholder="Prénom"
              />
            </div>
            <div className="grid gap-2">
              <Label>Spécialité</Label>
              <Select
                value={profForm.specialite}
                onValueChange={(v) => setProfForm((f) => ({ ...f, specialite: v as Specialite }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choisir" />
                </SelectTrigger>
                <SelectContent>
                  {SPECIALITES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setProfDialog(null)}>Annuler</Button>
            <Button onClick={saveProf}>{profDialog === "add" ? "Ajouter" : "Enregistrer"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Ajout/Edit Module */}
      <Dialog open={moduleDialog !== null} onOpenChange={(o) => !o && setModuleDialog(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{moduleDialog === "add" ? "Ajouter un module" : "Modifier le module"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Id</Label>
                <Input
                  value={moduleForm.id}
                  onChange={(e) => setModuleForm((f) => ({ ...f, id: e.target.value }))}
                  placeholder="ex: m39"
                  disabled={moduleDialog === "edit"}
                />
              </div>
              <div className="grid gap-2">
                <Label>Code</Label>
                <Input
                  value={moduleForm.code}
                  onChange={(e) => setModuleForm((f) => ({ ...f, code: e.target.value }))}
                  placeholder="ex: MATH101"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Nom du module</Label>
              <Input
                value={moduleForm.nom}
                onChange={(e) => setModuleForm((f) => ({ ...f, nom: e.target.value }))}
                placeholder="Nom"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Semestre</Label>
                <Select
                  value={moduleForm.semestre}
                  onValueChange={(v) => setModuleForm((f) => ({ ...f, semestre: v as Semestre }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir" />
                  </SelectTrigger>
                  <SelectContent>
                    {SEMESTRES.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Heures</Label>
                <Input
                  type="number"
                  value={moduleForm.heures}
                  onChange={(e) => setModuleForm((f) => ({ ...f, heures: parseInt(e.target.value, 10) || 0 }))}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Filière</Label>
              <Select
                value={moduleForm.filiere}
                onValueChange={(v) => setModuleForm((f) => ({ ...f, filiere: v as Filiere }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choisir" />
                </SelectTrigger>
                <SelectContent>
                  {FILIERES.map((f) => (
                    <SelectItem key={f} value={f}>{f}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Professeur assigné (optionnel)</Label>
              <Select
                value={moduleForm.professeurId}
                onValueChange={(v) => setModuleForm((f) => ({ ...f, professeurId: v }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Aucun" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE_VALUE}>Aucun</SelectItem>
                  {professeurs.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      PR. {p.nom} {p.prenom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModuleDialog(null)}>Annuler</Button>
            <Button onClick={saveModule}>{moduleDialog === "add" ? "Ajouter" : "Enregistrer"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation suppression */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer &quot;{deleteTarget?.label}&quot; ?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground">
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
