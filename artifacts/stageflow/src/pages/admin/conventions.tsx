import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Search, Download, Eye, CheckCircle2, Clock } from "lucide-react";
import { conventions } from "../../data/mock";
import { toast } from "sonner";

export default function Conventions() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleApprove = () => {
    toast.success("Convention validée !");
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Gestion des Conventions</h1>
          <p className="text-muted-foreground">Suivi des signatures et validation scolarité.</p>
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
                <TableHead>Entreprise</TableHead>
                <TableHead>Progression Signature</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {conventions.map((conv) => (
                <TableRow key={conv.id}>
                  <TableCell className="font-medium">{conv.student}</TableCell>
                  <TableCell>{conv.company}</TableCell>
                  <TableCell className="w-[200px]">
                    <div className="flex items-center gap-2">
                      <Progress value={conv.progress} className="h-2" />
                      <span className="text-xs text-muted-foreground w-8">{conv.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {conv.status === "Signé" && <Badge variant="secondary" className="bg-success/10 text-success border-success/20">Signé</Badge>}
                    {conv.status === "En attente" && <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20">En attente</Badge>}
                    {conv.status === "Bloqué" && <Badge variant="secondary" className="bg-destructive/10 text-destructive border-destructive/20">Bloqué</Badge>}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      {conv.status === "En attente" && conv.progress > 50 && (
                         <Button size="sm" className="bg-success hover:bg-success/90" onClick={handleApprove}>
                           <CheckCircle2 className="w-4 h-4 mr-1"/> Valider
                         </Button>
                      )}
                      <Button variant="ghost" size="icon" title="Voir">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Télécharger">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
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
