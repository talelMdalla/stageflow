import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

export default function Parametres() {

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Paramètres enregistrés !");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Paramètres de la Plateforme</h1>
        <p className="text-muted-foreground">Configuration globale de l'établissement.</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px] mb-6">
          <TabsTrigger value="general">Général</TabsTrigger>
          <TabsTrigger value="annees">Années Univ.</TabsTrigger>
          <TabsTrigger value="filieres">Filières</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Établissement</CardTitle>
              <CardDescription>Informations administratives de l'école ou université.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
                <div className="space-y-2">
                  <Label>Nom de l'établissement</Label>
                  <Input defaultValue="Université Paris Descartes" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Responsable des stages</Label>
                    <Input defaultValue="Sophie Martin" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email de contact</Label>
                    <Input type="email" defaultValue="scolarite.stages@univ.fr" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Adresse</Label>
                  <Input defaultValue="12 rue de l'École de Médecine, 75006 Paris" />
                </div>
                <Button type="submit">Enregistrer les modifications</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="annees">
          <Card>
            <CardHeader>
              <CardTitle>Année Académique Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 border rounded-lg bg-primary/5 border-primary/20 mb-4">
                <div>
                  <h3 className="font-bold text-lg">2023 - 2024</h3>
                  <p className="text-sm text-muted-foreground">En cours</p>
                </div>
                <Badge>Actif</Badge>
              </div>
              <Button variant="outline">Préparer l'année 2024 - 2025</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="filieres">
          <Card>
            <CardHeader>
              <CardTitle>Gestion des Filières</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-6">
                {["Informatique", "Data Science", "Gestion", "Génie Civil"].map(f => (
                  <div key={f} className="flex justify-between items-center p-3 border rounded bg-background">
                    <span className="font-medium">{f}</span>
                    <Button variant="ghost" size="sm" className="text-destructive">Désactiver</Button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 max-w-sm">
                <Input placeholder="Nouvelle filière..." />
                <Button variant="secondary">Ajouter</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Règles de Notifications Automatiques</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Rappel signatures conventions</p>
                  <p className="text-sm text-muted-foreground">Envoie un email si une convention stagne depuis 7 jours.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Alertes soutenances étudiantes</p>
                  <p className="text-sm text-muted-foreground">Notifie l'étudiant 48h avant sa soutenance.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Récapitulatif hebdomadaire enseignants</p>
                  <p className="text-sm text-muted-foreground">Envoie un résumé des journaux de bord le vendredi.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

    </div>
  );
}
