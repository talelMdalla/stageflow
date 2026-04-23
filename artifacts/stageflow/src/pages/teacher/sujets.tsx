import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Plus, MoreVertical, Edit2, Trash2 } from "lucide-react";
import { teacherSubjects } from "../../data/mock";
import { toast } from "sonner";

export default function Sujets() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Sujet créé avec succès !");
    setIsOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mes Sujets Proposés</h1>
          <p className="text-muted-foreground">Gérez vos propositions de PFE.</p>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button size="lg">
              <Plus className="w-5 h-5 mr-2" />
              Créer un Nouveau Sujet
            </Button>
          </SheetTrigger>
          <SheetContent className="sm:max-w-[500px] overflow-y-auto">
            <SheetHeader className="mb-6">
              <SheetTitle>Nouveau Sujet de PFE</SheetTitle>
              <SheetDescription>Détaillez votre proposition pour les étudiants.</SheetDescription>
            </SheetHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Titre du sujet</Label>
                <Input id="title" required placeholder="Ex: Optimisation d'algorithmes..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="filiere">Filière</Label>
                <Select required>
                  <SelectTrigger id="filiere">
                    <SelectValue placeholder="Sélectionnez une filière" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">Informatique</SelectItem>
                    <SelectItem value="data">Data Science</SelectItem>
                    <SelectItem value="gestion">Gestion</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="desc">Description</Label>
                <Textarea id="desc" rows={5} required minLength={30} placeholder="Décrivez le contexte et les objectifs..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tech">Compétences / Technologies</Label>
                <Input id="tech" placeholder="Ex: React, Python, Gestion de projet..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="max">Nombre max d'étudiants</Label>
                <Input id="max" type="number" min={1} max={5} defaultValue={1} required />
              </div>
              <SheetFooter className="mt-8">
                <Button variant="outline" type="button" onClick={() => setIsOpen(false)}>Annuler</Button>
                <Button type="submit">Publier le sujet</Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Titre</TableHead>
                <TableHead>Filière</TableHead>
                <TableHead>Technologies</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Candidats</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teacherSubjects.map((sujet) => (
                <TableRow key={sujet.id}>
                  <TableCell className="font-medium max-w-[300px] truncate" title={sujet.title}>{sujet.title}</TableCell>
                  <TableCell>{sujet.filiere}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {sujet.tech.map(t => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}
                    </div>
                  </TableCell>
                  <TableCell>
                    {sujet.status === "Publié" ? (
                      <Badge variant="outline" className="bg-success/10 text-success border-success/20">Publié</Badge>
                    ) : (
                      <Badge variant="outline" className="bg-muted text-muted-foreground border-border">Brouillon</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{sujet.candidates}/{sujet.maxCandidates}</span>
                      <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${(sujet.candidates / sujet.maxCandidates) * 100}%` }} />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem><Edit2 className="w-4 h-4 mr-2" /> Modifier</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" /> Supprimer</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
