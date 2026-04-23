import Etudiants from "./etudiants";

export default function Evaluations() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Évaluations</h1>
        <p className="text-muted-foreground">Gérez les notes et appréciations finales.</p>
      </div>
      <Etudiants />
    </div>
  );
}
