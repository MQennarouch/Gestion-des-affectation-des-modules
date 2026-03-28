import { Professeur } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface ProfesteursListProps {
  professeurs: Professeur[];
}

export function ProfesseursList({ professeurs }: ProfesteursListProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="border-b bg-gradient-to-r from-slate-50 to-gray-50">
        <CardTitle className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <span className="text-primary">👥</span>
          </div>
          Professeurs du département
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-3">
          {professeurs.map((prof) => (
            <div
              key={prof.id}
              className="flex items-center justify-between p-4 rounded-lg border bg-white hover:shadow-md hover:border-primary/20 transition-all duration-200"
            >
              <div className="flex-1">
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
                    <Badge variant="secondary" className="mt-1 bg-blue-50 text-blue-700 border-blue-200">
                      {prof.specialite}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="text-right px-4">
                <p className="text-sm text-muted-foreground mb-1">Charge horaire</p>
                <p className={`text-xl font-bold ${prof.chargeHoraire > 0 ? 'text-primary' : 'text-muted-foreground'}`}>
                  {prof.chargeHoraire}h
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}