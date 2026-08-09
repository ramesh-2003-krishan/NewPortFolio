export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  gradient: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "sustainable-dev",
    title: "Sustainable Development",
    description: "Exploring inclusive and sustainable approaches to socio-economic development.",
    iconName: "Leaf",
    gradient: "from-emerald-500/20 via-teal-500/10 to-green-500/5",
  },
  {
    id: "community-dev",
    title: "Community Development",
    description: "Interested in empowering communities and supporting initiatives that improve livelihoods and well-being.",
    iconName: "HeartHandshake",
    gradient: "from-pink-500/20 via-rose-500/10 to-purple-500/5",
  },
  {
    id: "ict4d",
    title: "ICT for Development",
    description: "Exploring how information and communication technologies can contribute to development and digital transformation.",
    iconName: "Globe2",
    gradient: "from-cyan-500/20 via-blue-500/10 to-indigo-500/5",
  },
  {
    id: "project-mgmt",
    title: "Project Management",
    description: "Interested in planning, coordinating, and implementing meaningful development projects.",
    iconName: "Kanban",
    gradient: "from-indigo-500/20 via-purple-500/10 to-teal-500/5",
  },
];
