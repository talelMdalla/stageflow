export const users = {
  Etudiant: { name: "Marie Dubois", avatar: "MD", email: "marie.dubois@etu.univ.fr" },
  Enseignant: { name: "Jean-Pierre Moreau", avatar: "JM", email: "jp.moreau@univ.fr" },
  Admin: { name: "Sophie Martin", avatar: "SM", email: "admin@univ.fr" },
};

export const stats = {
  student: {
    candidatures: 3,
    entretiens: 1,
    sauvegardes: 5
  },
  admin: {
    totalStudents: 450,
    activeInternships: 320,
    pendingConventions: 15,
    plannedDefenses: 42
  }
};

export const offers = [
  { id: 1, title: "Développeur React / Node.js", company: "Capgemini", location: "Paris", tech: ["React", "Node.js", "TypeScript"], duration: "6 mois", applied: true, category: "Informatique" },
  { id: 2, title: "Data Scientist Junior", company: "Dassault Systèmes", location: "Toulouse", tech: ["Python", "TensorFlow", "SQL"], duration: "6 mois", applied: false, category: "Data Science" },
  { id: 3, title: "Ingénieur Cybersécurité", company: "Orange", location: "Rennes", tech: ["Security", "Network", "Linux"], duration: "4-6 mois", applied: false, category: "Informatique" },
  { id: 4, title: "Product Manager Stage", company: "Decathlon", location: "Lille", tech: ["Agile", "Scrum", "Jira"], duration: "6 mois", applied: false, category: "Gestion" },
  { id: 5, title: "Développeur Fullstack", company: "Atos", location: "Lyon", tech: ["Java", "Spring", "Angular"], duration: "6 mois", applied: false, category: "Informatique" },
  { id: 6, title: "Analyste Financier", company: "BNP Paribas", location: "Paris", tech: ["Excel", "VBA", "Finance"], duration: "6 mois", applied: true, category: "Gestion" },
];

export const activities = [
  { id: 1, title: "Candidature envoyée", description: "Capgemini - Développeur React", time: "Il y a 2 heures", type: "apply" },
  { id: 2, title: "Convention validée", description: "La scolarité a validé votre convention", time: "Hier", type: "success" },
  { id: 3, title: "Nouvelle offre", description: "Orange recherche un Ingénieur Cybersécurité", time: "Il y a 2 jours", type: "info" }
];

export const logbookEntries = [
  { id: 1, week: "Semaine 3", date: "15 Mai 2024", content: "Développement de la fonctionnalité d'authentification. Mise en place de JWT et intégration avec le frontend React. Quelques difficultés avec la gestion des tokens expirés mais résolues avec l'aide de mon tuteur.", tags: ["React", "Auth"] },
  { id: 2, week: "Semaine 2", date: "08 Mai 2024", content: "Configuration de l'environnement de développement et prise en main du projet existant. Lecture de la documentation et premiers tickets assignés.", tags: ["Setup"] },
  { id: 3, week: "Semaine 1", date: "01 Mai 2024", content: "Accueil et intégration dans l'équipe. Présentation des outils de l'entreprise et des rituels agiles.", tags: ["Onboarding"] },
];

export const documents = [
  { id: 1, name: "Convention de Stage.pdf", type: "Convention", date: "10 Avril 2024", status: "Signé" },
  { id: 2, name: "Rapport Intermédiaire.pdf", type: "Rapport", date: "15 Juin 2024", status: "À soumettre" },
  { id: 3, name: "Présentation_Soutenance.pptx", type: "Présentation", date: "01 Septembre 2024", status: "Brouillon" },
];

export const teacherSubjects = [
  { id: 1, title: "Optimisation des algorithmes de machine learning pour la détection d'anomalies", filiere: "Data Science", tech: ["Python", "PyTorch"], status: "Publié", candidates: 2, maxCandidates: 3 },
  { id: 2, title: "Migration d'une architecture monolithique vers microservices", filiere: "Informatique", tech: ["Docker", "Kubernetes", "Java"], status: "Brouillon", candidates: 0, maxCandidates: 2 },
  { id: 3, title: "Analyse de l'impact des politiques RSE sur la performance financière", filiere: "Gestion", tech: ["Excel", "PowerBI"], status: "Publié", candidates: 1, maxCandidates: 1 },
];

export const assignedStudents = [
  { id: 1, name: "Lucas Martin", avatar: "LM", subject: "Développement d'une plateforme SaaS", progress: 75, lastActivity: "Il y a 1 jour", notes: { rapport: 14, soutenance: 15, entreprise: 16 } },
  { id: 2, name: "Chloé Bernard", avatar: "CB", subject: "Analyse prédictive de données clients", progress: 40, lastActivity: "Il y a 3 jours", notes: { rapport: null, soutenance: null, entreprise: null } },
  { id: 3, name: "Thomas Petit", avatar: "TP", subject: "Refonte de l'interface utilisateur", progress: 90, lastActivity: "Il y a 2 heures", notes: { rapport: 16, soutenance: 17, entreprise: 18 } },
];

export const conventions = [
  { id: 1, student: "Marie Dubois", company: "Capgemini", status: "En attente", progress: 50 },
  { id: 2, student: "Lucas Martin", company: "Orange", status: "Signé", progress: 100 },
  { id: 3, student: "Chloé Bernard", company: "Dassault Systèmes", status: "Bloqué", progress: 25 },
];

export const waitingDefenses = [
  { id: 1, student: "Aïcha Benali", subject: "IA pour la santé", encadrant: "M. Lefebvre" },
  { id: 2, student: "Hugo Leroy", subject: "Cybersécurité IoT", encadrant: "Mme. Richard" },
];
