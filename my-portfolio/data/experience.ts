export interface TimelineItem {
  id: string;
  year: string;
  duration?: string;
  title: string;
  organization: string;
  employmentType?: string;
  location?: string;
  workMode?: string;
  description: string;
  highlights: string[];
}

export const timelineData: TimelineItem[] = [
  {
    id: "sadaharitha",
    year: "May 2023 – May 2024",
    duration: "1 year 1 month",
    title: "Business Coordinator",
    organization: "Sadaharitha Plantations Limited",
    employmentType: "Full-time",
    location: "Embilipitiya, Sabaragamuwa Province, Sri Lanka",
    workMode: "On-site",
    description:
      "Worked as a Business Coordinator at Sadaharitha Plantations Limited, contributing to business coordination, international relations, stakeholder communication, and professional relationship management within the agricultural sector.",
    highlights: [
      "International Relations",
      "Communication",
      "Business Coordination",
      "Stakeholder Engagement",
      "Professional Relationship Management",
    ],
  },
];

export interface EducationDetail {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  period: string;
  associatedSkills: string[];
  gradient: string;
}

export const educationData: EducationDetail[] = [
  {
    id: "ba-dev-studies",
    institution: "University of Kelaniya, Sri Lanka",
    degree: "BA Hons Development Studies",
    field: "Development Studies",
    period: "2022 – Present",
    associatedSkills: ["Web Development", "Adobe Photoshop", "Social Research"],
    gradient: "from-emerald-500/20 via-teal-500/10 to-indigo-500/5",
  },
  {
    id: "diploma-ict",
    institution: "University of Kelaniya, Sri Lanka",
    degree: "Diploma of Information Communication Technology",
    field: "Information Communication Technology",
    period: "August 2023 – August 2027",
    associatedSkills: ["Social Research"],
    gradient: "from-indigo-500/20 via-cyan-500/10 to-blue-500/5",
  },
];
