import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Briefcase, FileCheck2, CalendarDays, CheckCircle2 } from "lucide-react";
import { stats, conventions, waitingDefenses } from "../../data/mock";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";

export default function AdminDashboard() {
  
  const approveConvention = (id: number) => {
    toast.success("Convention approuvée !");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord Admin</h1>
        <p className="text-muted-foreground mt-1">Vue globale sur les stages et PFE de l'établissement.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Étudiants</p>
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-bold">{stats.admin.totalStudents}</h3>
                <Badge variant="outline" className="text-success border-success/20 bg-success/10 text-xs py-0">+5%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-success/10 text-success rounded-lg">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Stages en cours</p>
              <h3 className="text-2xl font-bold">{stats.admin.activeInternships}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-warning/10 text-warning rounded-lg">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Conventions attente</p>
              <h3 className="text-2xl font-bold">{stats.admin.pendingConventions}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-sidebar-accent text-sidebar-accent-foreground rounded-lg">
              <CalendarDays className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Soutenances prévues</p>
              <h3 className="text-2xl font-bold">{stats.admin.plannedDefenses}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Actions Urgentes */}
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg text-warning flex items-center gap-2">
              <FileCheck2 className="w-5 h-5" /> Actions Urgentes
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="space-y-4">
              {conventions.filter(c => c.status === "En attente").map((conv) => (
                <div key={conv.id} className="flex items-center justify-between p-4 border rounded-xl bg-background shadow-sm hover:border-warning/50 transition-colors">
                  <div>
                    <p className="font-semibold">{conv.student}</p>
                    <p className="text-sm text-muted-foreground">Convention avec {conv.company}</p>
                  </div>
                  <Button size="sm" className="bg-success hover:bg-success/90" onClick={() => approveConvention(conv.id)}>
                    <CheckCircle2 className="w-4 h-4 mr-1" /> Approuver
                  </Button>
                </div>
              ))}
              {conventions.filter(c => c.status === "En attente").length === 0 && (
                <p className="text-center py-8 text-muted-foreground">Aucune action urgente.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Calendar Mini */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Soutenances à venir</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <Calendar mode="single" className="rounded-md border border-border" />
            <div className="w-full mt-4 space-y-2">
              {waitingDefenses.slice(0,2).map(d => (
                <div key={d.id} className="text-sm p-2 bg-muted rounded-md border border-border">
                  <span className="font-medium block">{d.student}</span>
                  <span className="text-muted-foreground text-xs">{d.encadrant}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
