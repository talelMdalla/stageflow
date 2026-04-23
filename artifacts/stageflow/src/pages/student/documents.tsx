import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, CheckCircle2, Clock } from "lucide-react";
import { documents } from "../../data/mock";

export default function Documents() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Documents & Rapports</h1>
        <p className="text-muted-foreground mt-1">Consultez et téléchargez les documents liés à votre stage.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents.map((doc) => (
          <Card key={doc.id} className="flex flex-col">
            <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <FileText className="w-6 h-6" />
              </div>
              {doc.status === "Signé" && <Badge variant="secondary" className="bg-success/10 text-success border-success/20"><CheckCircle2 className="w-3 h-3 mr-1" /> Signé</Badge>}
              {doc.status === "À soumettre" && <Badge variant="secondary" className="bg-warning/10 text-warning border-warning/20"><Clock className="w-3 h-3 mr-1" /> À soumettre</Badge>}
              {doc.status === "Brouillon" && <Badge variant="outline" className="text-muted-foreground">Brouillon</Badge>}
            </CardHeader>
            <CardContent className="flex-1">
              <CardTitle className="text-base mb-1 line-clamp-1">{doc.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{doc.type}</p>
              <p className="text-xs text-muted-foreground mt-2">Dernière modif. : {doc.date}</p>
            </CardContent>
            <div className="p-4 pt-0 mt-auto">
              <Button variant="outline" className="w-full" disabled={doc.status === "À soumettre" || doc.status === "Brouillon"}>
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
