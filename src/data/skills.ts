export interface Skill {
  name: string;
  level: number;
  category: "frontend" | "ui" | "tools";
}

export const skillsData: Skill[] = [
  // Frontend Core
  { name: "Next.js", level: 95, category: "frontend" },
  { name: "React", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "JavaScript (ES6+)", level: 95, category: "frontend" },
  { name: "HTML5 / Semantic", level: 95, category: "frontend" },

  // UI Engineering
  { name: "Tailwind CSS", level: 95, category: "ui" },
  { name: "CSS3 / Animations", level: 90, category: "ui" },
  { name: "Responsive Design", level: 95, category: "ui" },
  { name: "Accessibility (a11y)", level: 85, category: "ui" },

  // Tools
  { name: "Git / GitHub", level: 90, category: "tools" },
  { name: "Vite / Webpack", level: 85, category: "tools" },
  { name: "Testing (Jest/RTL)", level: 80, category: "tools" },
];

export const categoryLabels = {
  frontend: "Frontend Core",
  ui: "UI Engineering",
  tools: "Tools & Workflow",
};

export const categoryIcons = {
  frontend: "⚛",
  ui: "🎨",
  tools: "🛠",
};