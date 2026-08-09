export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  period?: string;
  organization?: string;
  course?: string;
  program?: string;
  institution?: string;
  technologies: string[];
  description: string;
  additionalDescription?: string;
  keyContributions?: string[];
  sdgs?: string[];
  outcome?: string;
  highlight?: string;
  gradient: string;
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "project-sasthira",
    title: "Project Sasthira",
    subtitle: "Six-Month Community Development & Poverty Alleviation Initiative",
    category: "Community Development Initiative",
    period: "October 2025 – Present",
    organization: "Leo Club of University of Kelaniya",
    featured: true,
    description:
      "Project Sasthira is a six-month community-based development initiative focused on improving the living conditions of vulnerable communities in underserved areas. The project aligns with key Sustainable Development Goals, particularly No Poverty (SDG 1) and Zero Hunger (SDG 2).",
    additionalDescription:
      "Through this initiative, we work to uplift the quality of life of low-income families, with special attention to school children and young individuals. The project involves community engagement, awareness programs, and practical interventions aimed at reducing poverty and addressing food insecurity.",
    keyContributions: [
      "Coordinating project activities",
      "Engaging with local stakeholders",
      "Supporting community initiatives",
      "Community development",
      "Project management",
      "Poverty alleviation",
      "Sustainable development",
    ],
    sdgs: ["SDG 1 — No Poverty", "SDG 2 — Zero Hunger"],
    technologies: ["Community Development", "Project Management", "Stakeholder Engagement"],
    gradient: "from-emerald-500/20 via-teal-500/10 to-indigo-500/5",
  },
  {
    id: "d-fence",
    title: "D-Fence – Together Against Dengue",
    subtitle: "Campus Health & Environmental Action Project",
    category: "Community Development Project",
    course: "Community Development Practice",
    program: "Development Studies Degree Program",
    institution: "University of Kelaniya",
    technologies: ["Community Awareness", "Environmental Clean-Up", "Public Health", "Community Participation", "Social Responsibility"],
    description:
      "A community-based initiative addressing dengue risk on the University of Kelaniya campus through awareness, environmental clean-up activities, and community participation.",
    gradient: "from-teal-500/20 via-cyan-500/10 to-blue-500/5",
  },
  {
    id: "lumiglow",
    title: "LumiGlow Cosmetics",
    subtitle: "Beauty Cosmetics E-Commerce Platform",
    category: "Web Development",
    technologies: ["Joomla", "Web Development", "Content Management", "Responsive Web Design", "UI/UX Design"],
    description:
      "A modern and elegant beauty cosmetics website developed using Joomla CMS, focusing on a user-friendly, responsive, and visually appealing online shopping experience.",
    highlight: "Features responsive layout, product showcase, clean category navigation, and intuitive e-commerce UI/UX.",
    gradient: "from-purple-500/20 via-pink-500/10 to-rose-500/5",
  },
  {
    id: "bakery-shop",
    title: "Bakery Shop Website",
    subtitle: "Warm & Interactive Showcase Site",
    category: "Web Development / UI Design",
    technologies: ["Joomla", "UI Design", "Responsive Web Development", "Content Management"],
    description:
      "A bakery shop website designed and developed using Joomla to create a warm, inviting, and visually appealing online presence while providing a smooth browsing experience.",
    highlight: "Intuitive navigation, bakery-focused visual branding, responsive layout, and product showcase.",
    gradient: "from-amber-500/20 via-orange-500/10 to-yellow-500/5",
  },
];
