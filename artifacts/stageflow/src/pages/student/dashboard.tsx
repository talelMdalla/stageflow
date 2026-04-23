import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Lock, Send, FileText, Bookmark } from "lucide-react";
import { stats, activities } from "../../data/mock";

export default function StudentDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Bonjour, Marie !</h1>
        <p className="text-muted-foreground mt-1">Voici l'avancement de votre recherche de stage.</p>
      </div>

      {/* Stepper */}
      <Card className="border-border">
        <CardContent className="p-6">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-border z-0" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/4 h-0.5 bg-success z-0" />
            
            <div className="relative z-10 flex flex-col items-center gap-2 bg-card px-2">
              <div className="w-10 h-10 rounded-full bg-success/10 text-success flex items-center justify-center border border-success/20">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-foreground">Candidature</span>
            </div>
            
            <div className="relative z-10 flex flex-col items-center gap-2 bg-card px-2">
              <div className="w-10 h-10 rounded-full bg-warning/10 text-warning flex items-center justify-center border border-warning/20">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-warning">Convention en cours</span>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-2 bg-card px-2">
              <div className="w-10 h-10 rounded-full bg-muted text-muted-foreground flex items-center justify-center border border-border">
                <Lock className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">En stage</span>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-2 bg-card px-2">
              <div className="w-10 h-10 rounded-full bg-muted text-muted-foreground flex items-center justify-center border border-border">
                <Lock className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Soutenance</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
              <Send className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Candidatures Envoyées</p>
              <h3 className="text-2xl font-bold">{stats.student.candidatures}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-warning/10 text-warning rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Entretiens Planifiés</p>
              <h3 className="text-2xl font-bold">{stats.student.entretiens}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-sidebar-accent text-sidebar-accent-foreground rounded-lg">
              <Bookmark className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Offres Sauvegardées</p>
              <h3 className="text-2xl font-bold">{stats.student.sauvegardes}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Activité Récente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {activities.map((act) => (
              <div key={act.id} className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="font-medium text-sm text-foreground">{act.title}</p>
                  <p className="text-sm text-muted-foreground">{act.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
