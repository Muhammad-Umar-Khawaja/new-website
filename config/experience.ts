import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  duration?: string;
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "soc-lab-nust",
    position: "Digital Design Intern",
    company: "System-on-Chip Lab, NUST",
    location: "Rawalpindi, Pakistan",
    startDate: new Date("2025-06-01"),
    endDate: new Date("2025-08-01"),
    duration: "June 2025 – Aug 2025",
    description: [
      "Designed and tested FPGA modules on Intel DE1-SoC using Verilog.",
      "Implemented VGA visualization algorithms by integrating FSMs with datapath modules.",
      "Completed 9 FPGA labs covering dual-port RAM, VGA controllers, and processor interfacing.",
      "Applied ETH Zurich Computer Architecture concepts to hardware design projects.",
    ],
    achievements: [
      "Designed and tested FPGA modules on Intel DE1-SoC using Verilog.",
      "Implemented VGA visualization algorithms by integrating FSMs with datapath modules.",
      "Completed 9 FPGA labs covering dual-port RAM, VGA controllers, and processor interfacing.",
      "Applied ETH Zurich Computer Architecture concepts to hardware design projects.",
    ],
    skills: ["FPGA", "Verilog", "DE1-SoC", "VGA", "Computer Architecture"],
    logo: "/neural-scale-logo.png",
  },
  {
    id: "alkhidmat-foundation",
    position: "Intern – Social Development",
    company: "Alkhidmat Foundation",
    location: "Rawalpindi, Pakistan",
    startDate: new Date("2025-06-01"),
    endDate: new Date("2025-08-01"),
    duration: "June 2025 – Aug 2025",
    description: [
      "Coordinated youth participation in the Digital Summit.",
      "Facilitated technology outreach and community engagement.",
    ],
    achievements: [
      "Coordinated youth participation in the Digital Summit.",
      "Facilitated technology outreach and community engagement.",
    ],
    skills: ["Automation", "Digital Design", "Workflow Automation"],
    logo: "/neural-scale-logo.png",
  },
];
