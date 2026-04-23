import { Switch, Route, Redirect } from "wouter";
import { RoleProvider, useRole } from "./contexts/RoleContext";
import { AppLayout } from "./layouts/AppLayout";
import Login from "./pages/login";

// Student
import StudentDashboard from "./pages/student/dashboard";
import Offres from "./pages/student/offres";
import MonStage from "./pages/student/mon-stage";
import Journal from "./pages/student/journal";
import Documents from "./pages/student/documents";

// Teacher
import TeacherDashboard from "./pages/teacher/dashboard";
import Sujets from "./pages/teacher/sujets";
import Etudiants from "./pages/teacher/etudiants";
import Evaluations from "./pages/teacher/evaluations";

// Admin
import AdminDashboard from "./pages/admin/dashboard";
import GestionOffres from "./pages/admin/offres";
import Conventions from "./pages/admin/conventions";
import Soutenances from "./pages/admin/soutenances";
import Parametres from "./pages/admin/parametres";

function ProtectedRoute({ component: Component, allowedRoles }: { component: any, allowedRoles: string[] }) {
  const { role } = useRole();
  if (!allowedRoles.includes(role)) {
    return <Redirect to="/dashboard" />;
  }
  return <Component />;
}

function Routes() {
  const { role } = useRole();

  return (
    <Switch>
      <Route path="/login" component={Login} />
      
      <Route path="/">
        <Redirect to="/dashboard" />
      </Route>

      <Route path="/dashboard">
        <AppLayout>
          {role === "Etudiant" && <StudentDashboard />}
          {role === "Enseignant" && <TeacherDashboard />}
          {role === "Admin" && <AdminDashboard />}
        </AppLayout>
      </Route>

      {/* Student Routes */}
      <Route path="/offres">
        <AppLayout><ProtectedRoute allowedRoles={["Etudiant"]} component={Offres} /></AppLayout>
      </Route>
      <Route path="/mon-stage">
        <AppLayout><ProtectedRoute allowedRoles={["Etudiant"]} component={MonStage} /></AppLayout>
      </Route>
      <Route path="/journal">
        <AppLayout><ProtectedRoute allowedRoles={["Etudiant"]} component={Journal} /></AppLayout>
      </Route>
      <Route path="/documents">
        <AppLayout><ProtectedRoute allowedRoles={["Etudiant"]} component={Documents} /></AppLayout>
      </Route>

      {/* Teacher Routes */}
      <Route path="/sujets">
        <AppLayout><ProtectedRoute allowedRoles={["Enseignant"]} component={Sujets} /></AppLayout>
      </Route>
      <Route path="/etudiants">
        <AppLayout><ProtectedRoute allowedRoles={["Enseignant"]} component={Etudiants} /></AppLayout>
      </Route>
      <Route path="/evaluations">
        <AppLayout><ProtectedRoute allowedRoles={["Enseignant"]} component={Evaluations} /></AppLayout>
      </Route>

      {/* Admin Routes */}
      <Route path="/gestion-offres">
        <AppLayout><ProtectedRoute allowedRoles={["Admin"]} component={GestionOffres} /></AppLayout>
      </Route>
      <Route path="/conventions">
        <AppLayout><ProtectedRoute allowedRoles={["Admin"]} component={Conventions} /></AppLayout>
      </Route>
      <Route path="/soutenances">
        <AppLayout><ProtectedRoute allowedRoles={["Admin"]} component={Soutenances} /></AppLayout>
      </Route>
      <Route path="/parametres">
        <AppLayout><ProtectedRoute allowedRoles={["Admin"]} component={Parametres} /></AppLayout>
      </Route>

      <Route>
        <AppLayout>
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <h2 className="text-4xl font-bold mb-4">404</h2>
            <p className="text-muted-foreground">Cette page n'existe pas ou vous n'y avez pas accès.</p>
          </div>
        </AppLayout>
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <RoleProvider>
      <Routes />
    </RoleProvider>
  );
}
