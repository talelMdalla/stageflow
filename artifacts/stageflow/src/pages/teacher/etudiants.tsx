import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Search, ChevronRight, FileText } from "lucide-react";
import { assignedStudents, logbookEntries, documents } from "../../data/mock";
import { toast } from "sonner";

export default function Etudiants() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [notes, setNotes] = useState({ rapport: 10, soutenance: 10, entreprise: 10 });

  const filtered = assignedStudents.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSaveNotes = () => {
    toast.success("Évaluation enregistrée avec succès !");
  };

  const avg = ((notes.rapport + notes.soutenance + notes.entreprise) / 3).toFixed(1);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mes Étudiants</h1>
          <p className="text-muted-foreground">Suivi et évaluation de vos stagiaires.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Rechercher un étudiant..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Étudiant</TableHead>
                <TableHead>Sujet</TableHead>
                <TableHead>Progression</TableHead>
                <TableHead>Dernière Activité</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((student) => (
                <Sheet key={student.id}>
                  <TableRow className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedStudent(student)}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">{student.avatar}</AvatarFallback>
                        </Avatar>
                        {student.name}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate">{student.subject}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={student.progress} className="w-[60%]" />
                        <span className="text-xs text-muted-foreground">{student.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{student.lastActivity}</TableCell>
                    <TableCell className="text-right">
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="sm">
                          Détails <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </SheetTrigger>
                    </TableCell>
                  </TableRow>

                  {/* Student Details Drawer */}
                  <SheetContent className="sm:max-w-[600px] overflow-y-auto">
                    <SheetHeader className="mb-6 flex flex-row items-center gap-4 space-y-0">
                      <Avatar className="w-14 h-14 border-2 border-primary/20">
                        <AvatarFallback className="bg-primary/10 text-primary text-lg">{student.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <SheetTitle>{student.name}</SheetTitle>
                        <p className="text-sm text-muted-foreground">{student.subject}</p>
                      </div>
                    </SheetHeader>

                    <div className="space-y-8">
                      {/* Documents */}
                      <section>
                        <h3 className="font-semibold mb-3 flex items-center gap-2"><FileText className="w-4 h-4 text-primary" /> Documents</h3>
                        <div className="grid gap-2">
                          {documents.map(doc => (
                            <div key={doc.id} className="flex items-center justify-between p-2 border rounded bg-background text-sm">
                              <span>{doc.name}</span>
                              <Button variant="ghost" size="sm" className="h-8">Ouvrir</Button>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* Journal Timeline (Readonly) */}
                      <section>
                        <h3 className="font-semibold mb-3">Journal de bord</h3>
                        <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px before:h-full before:w-0.5 before:bg-border">
                          {logbookEntries.slice(0,2).map(entry => (
                            <div key={entry.id} className="relative pl-8">
                              <div className="absolute left-0 top-1.5 w-5 h-5 rounded-full border-2 border-background bg-muted flex items-center justify-center"></div>
                              <div className="p-3 border rounded-lg bg-background">
                                <div className="flex justify-between text-xs mb-1">
                                  <span className="font-semibold">{entry.week}</span>
                                  <span className="text-muted-foreground">{entry.date}</span>
                                </div>
                                <p className="text-sm text-muted-foreground">{entry.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* Comments */}
                      <section>
                        <h3 className="font-semibold mb-3">Commentaire Enseignant</h3>
                        <div className="space-y-2">
                          <Textarea placeholder="Ajouter une note de suivi..." />
                          <Button variant="secondary" size="sm">Ajouter</Button>
                        </div>
                      </section>

                      {/* Evaluation */}
                      <section className="bg-muted p-4 rounded-xl">
                        <h3 className="font-semibold mb-4 text-lg">Évaluation Finale</h3>
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <div className="flex justify-between"><Label>Note Rapport</Label><span className="font-bold">{notes.rapport}/20</span></div>
                            <Slider value={[notes.rapport]} min={0} max={20} step={1} onValueChange={([v]) => setNotes(prev => ({...prev, rapport: v}))} />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between"><Label>Note Soutenance</Label><span className="font-bold">{notes.soutenance}/20</span></div>
                            <Slider value={[notes.soutenance]} min={0} max={20} step={1} onValueChange={([v]) => setNotes(prev => ({...prev, soutenance: v}))} />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between"><Label>Note Entreprise</Label><span className="font-bold">{notes.entreprise}/20</span></div>
                            <Slider value={[notes.entreprise]} min={0} max={20} step={1} onValueChange={([v]) => setNotes(prev => ({...prev, entreprise: v}))} />
                          </div>
                          
                          <div className="pt-4 border-t border-border flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Moyenne Générale</p>
                              <p className="text-3xl font-bold text-primary">{avg} <span className="text-base font-normal text-muted-foreground">/20</span></p>
                            </div>
                            <Button size="lg" onClick={handleSaveNotes}>Valider l'évaluation</Button>
                          </div>
                        </div>
                      </section>
                    </div>

                  </SheetContent>
                </Sheet>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
