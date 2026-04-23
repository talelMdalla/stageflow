import { Bell, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { RoleSwitcher } from "./role-switcher";
import { users } from "../data/mock";
import { useRole } from "../contexts/RoleContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Header() {
  const { role } = useRole();
  const user = users[role];

  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center flex-1 gap-6">
        <RoleSwitcher />
        <div className="relative w-96 hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Rechercher..." className="pl-9 bg-background border-input" />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-accent">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs text-muted-foreground">{role}</p>
          </div>
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-primary/10 text-primary">{user.avatar}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
