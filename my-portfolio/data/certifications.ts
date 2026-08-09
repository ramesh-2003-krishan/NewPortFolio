export interface Certification {
  id: string;
  title: string;
  provider: string;
  issued: string;
  credentialId: string;
  credentialUrl?: string;
  description: string;
  gradient: string;
}

export const certificationsData: Certification[] = [
  {
    id: "hrm-diploma",
    title: "Diploma in Modern Human Resource Management",
    provider: "Alison",
    issued: "May 2026",
    credentialId: "1486-58065705",
    description: "Comprehensive qualification covering strategic human resource management, organizational development, stakeholder alignment, and workforce planning.",
    gradient: "from-emerald-500/20 via-teal-500/10 to-indigo-500/5",
  },
  {
    id: "pm-diploma",
    title: "Diploma in Modern Project Management",
    provider: "Alison",
    issued: "May 2026",
    credentialId: "1511-58065705",
    description: "In-depth diploma in modern project management methodologies, lifecycle planning, risk management, and team coordination.",
    gradient: "from-indigo-500/20 via-cyan-500/10 to-blue-500/5",
  },
];
