import React from "react";
import { useData } from "../api/useData";
import { ProfesseursList } from "../components/ProfesseursList";
import { ModulesManager } from "../components/ModulesManager";
import { ChargeHoraireView } from "../components/ChargeHoraireView";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { CircleAlert } from "lucide-react";

export function UserView() {
  const { professeurs, modules, loading, error } = useData();
  const professeursAvecCharge = professeurs;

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
          <Link to="/">Réessayer</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="size-full bg-background overflow-auto">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl">Système de Gestion des Affectations</h1>
              <p className="text-blue-100">
                Département Informatique - Consultation (lecture seule)
              </p>
            </div>
            <Button asChild variant="secondary" size="sm">
              <Link to="/admin">Espace administration</Link>
            </Button>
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

          <TabsContent value="modules" className="mt-6">
            <ModulesManager
              modules={modules}
              professeurs={professeursAvecCharge}
              readOnly
            />
          </TabsContent>

          <TabsContent value="professeurs" className="mt-6">
            <ProfesseursList professeurs={professeursAvecCharge} />
          </TabsContent>

          <TabsContent value="charges" className="mt-6">
            <ChargeHoraireView
              professeurs={professeursAvecCharge}
              modules={modules}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
