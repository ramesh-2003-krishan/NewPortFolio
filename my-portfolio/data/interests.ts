export interface AreaOfInterest {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
}

export const areasOfInterest: AreaOfInterest[] = [
  {
    id: "sustainable-dev",
    title: "Sustainable Development",
    description: "Exploring inclusive approaches that balance economic growth, social equity, and environmental protection.",
    iconName: "Leaf",
    color: "from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30",
  },
  {
    id: "rural-dev",
    title: "Rural & Regional Development",
    description: "Addressing regional disparities, infrastructure access, and economic opportunities for rural communities.",
    iconName: "Landmark",
    color: "from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30",
  },
  {
    id: "population-studies",
    title: "Population Studies",
    description: "Analyzing demographic shifts, human settlement patterns, and socio-economic indicators.",
    iconName: "Users",
    color: "from-blue-500/20 to-indigo-500/10 text-blue-400 border-blue-500/30",
  },
  {
    id: "community-empowerment",
    title: "Community Empowerment",
    description: "Fostering local capacity building, civic participation, and social inclusion at the grassroots level.",
    iconName: "HeartHandshake",
    color: "from-pink-500/20 to-rose-500/10 text-pink-400 border-pink-500/30",
  },
  {
    id: "dev-project-planning",
    title: "Development Project Planning",
    description: "Designing structured frameworks, feasibility assessments, and sustainable project goals.",
    iconName: "Compass",
    color: "from-cyan-500/20 to-teal-500/10 text-cyan-400 border-cyan-500/30",
  },
  {
    id: "project-management",
    title: "Project Management",
    description: "Managing project lifecycles, cross-functional teams, timelines, and stakeholder deliverables.",
    iconName: "Kanban",
    color: "from-purple-500/20 to-indigo-500/10 text-purple-400 border-purple-500/30",
  },
  {
    id: "ict4d",
    title: "ICT for Development",
    description: "Leveraging digital tools and telecommunications to solve socio-economic challenges.",
    iconName: "Globe2",
    color: "from-emerald-500/20 to-cyan-500/10 text-emerald-400 border-emerald-500/30",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    description: "Integrating modern technology solutions into public, social, and organizational frameworks.",
    iconName: "Zap",
    color: "from-indigo-500/20 to-purple-500/10 text-indigo-400 border-indigo-500/30",
  },
  {
    id: "research-data",
    title: "Research & Data",
    description: "Utilizing research data, analytics, and empirical evidence to guide development policies and strategy.",
    iconName: "BarChart3",
    color: "from-sky-500/20 to-blue-500/10 text-sky-400 border-sky-500/30",
  },
  {
    id: "international-relations",
    title: "International Relations",
    description: "Engaging global partners, cross-cultural communication, and international trade linkages.",
    iconName: "Globe",
    color: "from-teal-500/20 to-emerald-500/10 text-teal-400 border-teal-500/30",
  },
];
