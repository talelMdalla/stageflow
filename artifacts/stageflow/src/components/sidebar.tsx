import React from "react";
import { Link, useLocation } from "wouter";
import { useRole } from "../contexts/RoleContext";
import { 
  LayoutDashboard, 
  Briefcase, 
  BookOpen, 
  FileText, 
  Users, 
  GraduationCap, 
  Settings, 
  CalendarDays,
  FileCheck2,
  FolderKanban
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const { role } = useRole();
  const [location] = useLocation();

  const navItems = {
    Etudiant: [
      { path: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
      { path: "/offres", label: "Offres de stages", icon: Briefcase },
      { path: "/mon-stage", label: "Mon Stage", icon: BookOpen },
      { path: "/journal", label: "Journal de bord", icon: FileText },
      { path: "/documents", label: "Documents & Rapports", icon: FileCheck2 },
    ],
    Enseignant: [
      { path: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
      { path: "/sujets", label: "Mes Sujets", icon: FolderKanban },
      { path: "/etudiants", label: "Mes Étudiants", icon: Users },
      { path: "/evaluations", label: "Évaluations", icon: GraduationCap },
    ],
    Admin: [
      { path: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
      { path: "/gestion-offres", label: "Gestion des Offres", icon: Briefcase },
      { path: "/conventions", label: "Gestion Conventions", icon: FileCheck2 },
      { path: "/soutenances", label: "Soutenances", icon: CalendarDays },
      { path: "/parametres", label: "Paramètres", icon: Settings },
    ]
  };

  const links = navItems[role] || navItems.Etudiant;

  return (
    <div className="w-64 border-r border-border bg-sidebar h-full flex flex-col hidden md:flex">
      <div className="p-6">
        <h1 className="text-xl font-bold text-primary flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          StageFlow
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.startsWith(link.path);
          return (
            <Link key={link.path} href={link.path} className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
              isActive 
                ? "bg-primary text-primary-foreground" 
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}>
              <Icon className="w-4 h-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
