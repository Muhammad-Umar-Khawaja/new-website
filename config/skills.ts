import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "AI & Automation",
    description:
      "n8n, LLM Integration, AI Agents, Workflow Automation, Voice AI, Chatbot Development",
    rating: 5,
    icon: Icons.sparkles,
  },
  {
    name: "Programming",
    description: "C/C++, MATLAB, Python, Assembly, Verilog",
    rating: 5,
    icon: Icons.laptop,
  },
  {
    name: "Hardware & FPGA",
    description:
      "Intel DE1-SoC, DE10, Quartus, ModelSim, RTL Design, Arduino",
    rating: 5,
    icon: Icons.settings,
  },
  {
    name: "Tools & CAD",
    description:
      "Proteus, Multisim, AutoCAD, PSpice, LabVIEW, Atmel Studio",
    rating: 4,
    icon: Icons.page,
  },
  {
    name: "Concepts",
    description:
      "Digital Logic, Machine Learning, Signal Processing, Computer Architecture, Cryptography",
    rating: 5,
    icon: Icons.gitRepoIcon,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);
