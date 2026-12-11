export interface Experience {
  id: string;
  year: string;
  title: string;
  company: string;
  description: string;
}

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    year: "2024 - Present",
    title: "[Current Role]",
    company: "[Company Name]",
    description: "Description of current role and responsibilities.",
  },
  {
    id: "exp-2",
    year: "2022 - 2024",
    title: "[Previous Role]",
    company: "[Company Name]",
    description: "Description of previous role.",
  },
  {
    id: "exp-3",
    year: "2020 - 2022",
    title: "[Earlier Role]",
    company: "[Company Name]",
    description: "Description of earlier role.",
  },
];