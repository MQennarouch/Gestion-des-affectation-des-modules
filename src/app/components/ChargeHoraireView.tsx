import { Professeur, Module } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

interface ChargeHoraireViewProps {
  professeurs: Professeur[];
  modules: Module[];
}

const MAX_CHARGE = 200; // Charge horaire maximale recommandée

export function ChargeHoraireView({ professeurs, modules }: ChargeHoraireViewProps) {
  const getModulesByProfesseur = (professeurId: string) => {
    return modules.filter((m) => m.professeurId === professeurId);
  };

  const getChargeHoraire = (professeurId: string) => {
    const modulesProf = getModulesByProfesseur(professeurId);
    return modulesProf.reduce((total, module) => total + module.heures, 0);
  };

  const getChargePercentage = (charge: number) => {
    return Math.min((charge / MAX_CHARGE) * 100, 100);
  };

  const getChargeColor = (charge: number) => {
    const percentage = (charge / MAX_CHARGE) * 100;
    if (percentage > 100) return "text-destructive";
    if (percentage > 80) return "text-orange-600";
    return "text-green-600";
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-gray-50">
        <CardTitle className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <span className="text-primary">📊</span>
          </div>
          Charge horaire des professeurs
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          {professeurs.map((prof) => {
            const modulesProf = getModulesByProfesseur(prof.id);
            const charge = getChargeHoraire(prof.id);
            const percentage = getChargePercentage(charge);

            return (
              <div key={prof.id} className="space-y-3 p-4 rounded-lg bg-slate-50 border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-md">
                      <span className="font-medium">
                        {prof.prenom[0]}{prof.nom[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        PR. {prof.nom} {prof.prenom}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {modulesProf.length} module{modulesProf.length > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xl font-bold ${getChargeColor(charge)}`}>
                      {charge}h / {MAX_CHARGE}h
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {percentage.toFixed(0)}%
                    </p>
                  </div>
                </div>
                
                <Progress value={percentage} className="h-3 bg-white" />
                
                {modulesProf.length > 0 && (
                  <div className="mt-3">
                    <details className="text-sm">
                      <summary className="cursor-pointer text-muted-foreground hover:text-foreground font-medium">
                        Voir les modules ({modulesProf.length})
                      </summary>
                      <ul className="mt-3 space-y-2 ml-4">
                        {modulesProf.map((module) => (
                          <li key={module.id} className="flex justify-between items-center p-2 bg-white rounded border">
                            <span>
                              <span className="font-semibold text-primary">{module.code}</span> - {module.nom}
                            </span>
                            <span className="text-muted-foreground font-medium ml-2">
                              {module.heures}h
                            </span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
          <h4 className="font-semibold mb-4 text-lg text-foreground">📈 Statistiques globales</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-muted-foreground text-sm mb-1">Total modules</p>
              <p className="text-3xl font-bold text-primary">{modules.length}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-muted-foreground text-sm mb-1">Modules affectés</p>
              <p className="text-3xl font-bold text-green-600">
                {modules.filter((m) => m.professeurId).length}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-muted-foreground text-sm mb-1">Modules non affectés</p>
              <p className="text-3xl font-bold text-orange-600">
                {modules.filter((m) => !m.professeurId).length}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}