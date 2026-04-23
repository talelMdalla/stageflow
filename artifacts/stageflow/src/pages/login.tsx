import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import { useRole } from "../contexts/RoleContext";

export default function Login() {
  const [, setLocation] = useLocation();
  const { setRole } = useRole();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setRole("Etudiant");
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-background bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
      <Card className="w-[400px] shadow-lg border-primary/10">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-primary-foreground" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-primary">StageFlow</CardTitle>
          <CardDescription>Plateforme de gestion des stages & PFE</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4 pt-4">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="email">Email institutionnel</label>
              <Input id="email" type="email" placeholder="prenom.nom@etu.univ.fr" required defaultValue="marie.dubois@etu.univ.fr" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium" htmlFor="password">Mot de passe</label>
                <a href="#" className="text-xs text-primary hover:underline">Oublié ?</a>
              </div>
              <Input id="password" type="password" required defaultValue="password" />
            </div>
            <Button type="submit" className="w-full mt-2">Se connecter</Button>
            <p className="text-center text-xs text-muted-foreground mt-4">
              Nouvel étudiant ? <a href="#" className="text-primary hover:underline">Créer un compte</a>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
