import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Building, Calendar, CheckCircle2 } from "lucide-react";
import { offers } from "../../data/mock";
import { toast } from "sonner";

export default function Offres() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filiere, setFiliere] = useState("all");

  const filteredOffers = offers.filter(o => {
    if (searchTerm && !o.title.toLowerCase().includes(searchTerm.toLowerCase()) && !o.company.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filiere !== "all" && o.category !== filiere) return false;
    return true;
  });

  const handleApply = (title: string) => {
    toast.success(`Candidature envoyée pour ${title} !`);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Offres de stages</h1>
          <p className="text-muted-foreground">Trouvez le stage idéal parmi nos entreprises partenaires.</p>
        </div>
      </div>

      <Card className="border-border bg-card">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher un poste, une entreprise..." 
              className="pl-9 bg-background"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={filiere} onValueChange={setFiliere}>
            <SelectTrigger className="w-full md:w-[200px] bg-background">
              <SelectValue placeholder="Filière" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les filières</SelectItem>
              <SelectItem value="Informatique">Informatique</SelectItem>
              <SelectItem value="Data Science">Data Science</SelectItem>
              <SelectItem value="Gestion">Gestion</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-full md:w-[200px] bg-background">
              <SelectValue placeholder="Localisation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="paris">Paris</SelectItem>
              <SelectItem value="lyon">Lyon</SelectItem>
              <SelectItem value="toulouse">Toulouse</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredOffers.map((offer) => (
          <Card key={offer.id} className="flex flex-col hover:border-primary/50 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary font-bold flex items-center justify-center text-xl shrink-0">
                  {offer.company.substring(0, 2).toUpperCase()}
                </div>
                {offer.applied && (
                  <Badge variant="secondary" className="bg-success/10 text-success hover:bg-success/20 border-success/20">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Postulé
                  </Badge>
                )}
              </div>
              <CardTitle className="line-clamp-1">{offer.title}</CardTitle>
              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Building className="w-4 h-4" />
                  <span>{offer.company}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{offer.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{offer.duration}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 pb-4">
              <div className="flex flex-wrap gap-2">
                {offer.tech.map(t => (
                  <Badge key={t} variant="outline" className="bg-muted text-muted-foreground font-normal">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="pt-0 mt-auto">
              <Button 
                variant={offer.applied ? "secondary" : "default"} 
                className="w-full"
                disabled={offer.applied}
                onClick={() => handleApply(offer.title)}
              >
                {offer.applied ? "Candidature envoyée" : "Postuler"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredOffers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Aucune offre ne correspond à vos critères.</p>
        </div>
      )}
    </div>
  );
}
