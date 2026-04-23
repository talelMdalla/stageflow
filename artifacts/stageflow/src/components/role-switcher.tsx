import { useRole } from "../contexts/RoleContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="role-switcher" className="text-sm text-muted-foreground whitespace-nowrap">Vue:</Label>
      <Select value={role} onValueChange={(val: any) => setRole(val)}>
        <SelectTrigger id="role-switcher" className="w-[140px] h-8 text-xs">
          <SelectValue placeholder="Rôle" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Etudiant">Étudiant</SelectItem>
          <SelectItem value="Enseignant">Enseignant</SelectItem>
          <SelectItem value="Admin">Admin</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
