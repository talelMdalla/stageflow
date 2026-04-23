import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { CalendarDays, User, Users } from "lucide-react";
import { waitingDefenses } from "../../data/mock";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function Soutenances() {
  const [selectedStudent, setSelectedStudent] = useState<any>(waitingDefenses[0]);
  const [date, setDate] = useState<Date | undefined>(new Date());

  const handlePlan = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Soutenance planifiée pour ${selectedStudent.student}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Planification des Soutenances</h1>
        <p className="text-muted-foreground">Assignez les dates, salles et jurys.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* List of Waiting */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2"><User className="w-5 h-5"/> En attente</h3>
          {waitingDefenses.map(student => (
            <Card 
              key={student.id} 
              className={`cursor-pointer transition-colors ${selectedStudent?.id === student.id ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}
              onClick={() => setSelectedStudent(student)}
            >
              <CardContent className="p-4">
                <p className="font-bold">{student.student}</p>
                <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{student.subject}</p>
                <Badge variant="outline" className="text-xs font-normal">Encadrant: {student.encadrant}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Assignment Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Planifier : {selectedStudent?.student}</CardTitle>
            <CardDescription>{selectedStudent?.subject}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePlan} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Date de la soutenance</Label>
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-md border border-border w-full flex justify-center"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Heure</Label>
                    <Select required defaultValue="10:00">
                      <SelectTrigger>
                        <SelectValue placeholder="Heure" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="09:00">09:00</SelectItem>
                        <SelectItem value="10:00">10:00</SelectItem>
                        <SelectItem value="14:00">14:00</SelectItem>
                        <SelectItem value="15:30">15:30</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Salle</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner une salle" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Amphi A">Amphi A</SelectItem>
                        <SelectItem value="Salle 101">Salle 101</SelectItem>
                        <SelectItem value="Salle Visio 2">Salle Visio 2</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-4 p-4 border rounded-xl bg-muted/30">
                    <h4 className="font-semibold flex items-center gap-2"><Users className="w-4 h-4"/> Composition du Jury</h4>
                    <div className="space-y-2">
                      <Label>Président du Jury</Label>
                      <Select required>
                        <SelectTrigger><SelectValue placeholder="Sélectionner Enseignant" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="p1">Prof. Martin</SelectItem>
                          <SelectItem value="p2">Prof. Dubois</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Examinateur</Label>
                      <Select required>
                        <SelectTrigger><SelectValue placeholder="Sélectionner Enseignant" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="e1">M. Laurent</SelectItem>
                          <SelectItem value="e2">Mme. Bernard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button type="submit" className="w-full mt-auto" size="lg">
                    <CalendarDays className="w-4 h-4 mr-2" />
                    Valider la planification
                  </Button>
                </div>

              </div>
            </form>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}

