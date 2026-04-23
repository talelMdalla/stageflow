import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CheckCircle2, Clock, UploadCloud, File, FileText, CalendarDays } from "lucide-react";
import { logbookEntries } from "../../data/mock";

export default function MonStage() {
  const [fileUploaded, setFileUploaded] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Stage chez Capgemini</h1>
          <p className="text-muted-foreground flex items-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-success"></span>
            En cours — Encadré par M. Dupont
          </p>
        </div>
        <Button variant="outline" disabled>
          <FileText className="w-4 h-4 mr-2" />
          Télécharger la Convention
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Statut de la Convention</CardTitle>
          <CardDescription>Suivi des signatures des différentes parties prenantes.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center p-4 border rounded-lg bg-background text-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-success/20">
                <AvatarFallback className="bg-success/10 text-success font-medium">ET</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">Étudiant</p>
                <p className="text-xs text-muted-foreground mb-2">Vous</p>
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Signé
                </Badge>
              </div>
            </div>

            <div className="flex flex-col items-center p-4 border rounded-lg bg-background text-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-success/20">
                <AvatarFallback className="bg-success/10 text-success font-medium">EN</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">Enseignant</p>
                <p className="text-xs text-muted-foreground mb-2">M. Dupont</p>
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Signé
                </Badge>
              </div>
            </div>

            <div className="flex flex-col items-center p-4 border rounded-lg bg-background text-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-success/20">
                <AvatarFallback className="bg-success/10 text-success font-medium">CP</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">Entreprise</p>
                <p className="text-xs text-muted-foreground mb-2">Capgemini</p>
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Signé
                </Badge>
              </div>
            </div>

            <div className="flex flex-col items-center p-4 border rounded-lg bg-background text-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-warning/20">
                <AvatarFallback className="bg-warning/10 text-warning font-medium">AD</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">Administration</p>
                <p className="text-xs text-muted-foreground mb-2">Scolarité</p>
                <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20">
                  <Clock className="w-3 h-3 mr-1" /> En attente
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg">Journal de bord récent</CardTitle>
              <CardDescription>Vos 3 dernières entrées</CardDescription>
            </div>
            <Button size="sm" variant="ghost">Voir tout</Button>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent pt-2">
              {logbookEntries.map((entry, index) => (
                <div key={entry.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card text-muted-foreground shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm">
                    <CalendarDays className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-background shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm">{entry.week}</span>
                      <span className="text-xs text-muted-foreground">{entry.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{entry.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Livrables</CardTitle>
            <CardDescription>Déposez vos documents finaux ici.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-sm font-medium">Rapport PFE (PDF)</h4>
              {!fileUploaded ? (
                <div 
                  className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => setFileUploaded(true)}
                >
                  <div className="mx-auto w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium">Cliquez ou glissez un fichier ici</p>
                  <p className="text-xs text-muted-foreground mt-1">PDF jusqu'à 20 MB</p>
                </div>
              ) : (
                <div className="flex items-center p-4 border border-border rounded-xl bg-background">
                  <div className="p-2 bg-primary/10 text-primary rounded-lg mr-4">
                    <File className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">Rapport_Final_V1.pdf</p>
                    <p className="text-xs text-muted-foreground">4.2 MB • Ajouté à l'instant</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => setFileUploaded(false)}>Supprimer</Button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium">Code source / Annexes</h4>
              <div className="flex gap-2">
                <Input placeholder="Lien GitHub ou Drive..." className="flex-1" />
                <Button variant="secondary">Enregistrer</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
