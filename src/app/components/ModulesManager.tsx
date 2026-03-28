import { Module, Professeur, Semestre, Filiere } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Pencil, Trash2 } from "lucide-react";

interface ModulesManagerProps {
  modules: Module[];
  professeurs: Professeur[];
  onAffectation?: (moduleId: string, professeurId: string) => void;
  onEditModule?: (module: Module) => void;
  onDeleteModule?: (module: Module) => void;
  readOnly?: boolean;
}

const semestres: Semestre[] = ["S1", "S2", "S3", "S4", "S5", "S6"];

export function ModulesManager({ modules, professeurs, onAffectation, onEditModule, onDeleteModule, readOnly }: ModulesManagerProps) {
  const getModulesBySemestre = (semestre: Semestre) => {
    return modules.filter((m) => m.semestre === semestre);
  };

  const getProfesseurById = (id?: string) => {
    return professeurs.find((p) => p.id === id);
  };

  const getFiliereBadgeColor = (filiere: Filiere) => {
    if (filiere === "Génie Informatique") return "bg-blue-100 text-blue-800 hover:bg-blue-100";
    if (filiere === "Ingénierie des systèmes informatiques et technologies web") 
      return "bg-green-100 text-green-800 hover:bg-green-100";
    return "bg-purple-100 text-purple-800 hover:bg-purple-100";
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-gray-50">
        <CardTitle className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <span className="text-primary">📚</span>
          </div>
          Gestion des modules par semestre
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <Tabs defaultValue="S1" className="w-full">
          <TabsList className="grid w-full grid-cols-6 h-11 bg-slate-100">
            {semestres.map((sem) => (
              <TabsTrigger key={sem} value={sem} className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                {sem}
              </TabsTrigger>
            ))}
          </TabsList>

          {semestres.map((sem) => (
            <TabsContent key={sem} value={sem} className="mt-6">
              <div className="space-y-4">
                {getModulesBySemestre(sem).length === 0 ? (
                  <p className="text-center text-muted-foreground py-12 bg-slate-50 rounded-lg">
                    Aucun module pour ce semestre
                  </p>
                ) : (
                  getModulesBySemestre(sem).map((module) => {
                    const prof = getProfesseurById(module.professeurId);
                    return (
                      <div
                        key={module.id}
                        className="p-5 rounded-lg border bg-white hover:shadow-md transition-shadow duration-200 space-y-4"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className="font-mono text-xs">{module.code}</Badge>
                              <h4 className="font-semibold text-foreground">{module.nom}</h4>
                              {!readOnly && (onEditModule || onDeleteModule) && (
                                <div className="flex gap-1 ml-auto">
                                  {onEditModule && (
                                    <Button variant="ghost" size="icon" onClick={() => onEditModule(module)} title="Modifier">
                                      <Pencil className="h-4 w-4" />
                                    </Button>
                                  )}
                                  {onDeleteModule && (
                                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => onDeleteModule(module)} title="Supprimer">
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  )}
                                </div>
                              )}
                            </div>
                            <Badge className={getFiliereBadgeColor(module.filiere)}>
                              {module.filiere}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-lg">
                            <span className="text-blue-600">⏱️</span>
                            <span className="font-semibold text-blue-700">{module.heures}h</span>
                          </div>
                        </div>

                        {!readOnly && onAffectation && (
                          <div className="flex items-center gap-3">
                            <label className="text-sm font-semibold min-w-fit text-muted-foreground">
                              Professeur assigné :
                            </label>
                            <Select
                              value={module.professeurId || ""}
                              onValueChange={(value) => onAffectation(module.id, value)}
                            >
                              <SelectTrigger className="flex-1 border-2 hover:border-primary/50 transition-colors">
                                <SelectValue placeholder="Sélectionner un professeur" />
                              </SelectTrigger>
                              <SelectContent>
                                {professeurs.map((prof) => (
                                  <SelectItem key={prof.id} value={prof.id}>
                                    PR. {prof.nom} {prof.prenom} - {prof.specialite}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        )}

                        {prof && (
                          <div className="flex items-center gap-3 pt-3 border-t bg-slate-50 -mx-5 -mb-5 px-5 py-3 rounded-b-lg">
                            <div className="size-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-sm">
                              <span className="text-sm font-medium">
                                {prof.prenom[0]}{prof.nom[0]}
                              </span>
                            </div>
                            <div className="text-sm">
                              <span className="font-semibold text-foreground">
                                PR. {prof.nom} {prof.prenom}
                              </span>
                              <span className="text-muted-foreground ml-2">
                                • {prof.specialite}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}