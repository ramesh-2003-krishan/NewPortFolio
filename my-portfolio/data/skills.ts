export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: { name: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Professional Skills",
    description: "International relations, business coordination, stakeholder engagement, and project leadership.",
    iconName: "Briefcase",
    skills: [
      { name: "International Relations" },
      { name: "Communication" },
      { name: "Business Coordination" },
      { name: "Stakeholder Engagement" },
      { name: "Project Management" },
      { name: "Community Development" },
      { name: "Poverty Alleviation" },
      { name: "Social Research" },
      { name: "Leadership" },
      { name: "Team Coordination" },
    ],
  },
  {
    title: "Technology & Digital Skills",
    description: "ICT literacy, web development, Joomla CMS, Adobe Photoshop, and digital design.",
    iconName: "Laptop",
    skills: [
      { name: "ICT" },
      { name: "Web Development" },
      { name: "Joomla CMS" },
      { name: "Adobe Photoshop" },
      { name: "Responsive Web Design" },
      { name: "UI/UX Design" },
      { name: "Digital Literacy" },
    ],
  },
  {
    title: "Development Areas",
    description: "Sustainable development framework, ICT4D, population studies, and data-driven policy.",
    iconName: "Globe2",
    skills: [
      { name: "Sustainable Development" },
      { name: "Community Development" },
      { name: "Development Planning" },
      { name: "ICT for Development" },
      { name: "Rural & Regional Development" },
      { name: "Population Studies" },
      { name: "Data-Driven Decision Making" },
    ],
  },
];
