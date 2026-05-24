import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "AI and engineering freelance services by Neural Scale.",
    metadata: {
      title: "Neural Scale – AI & Engineering Freelance Services",
      description: "Neural Scale – AI & Engineering Freelance Services",
    },
  },
  skills: {
    title: "Skills",
    description:
      "Technical strengths across AI, automation, FPGA, and embedded systems.",
    metadata: {
      title: "Skills",
      description:
        "Neural Scale skills across AI automation, programming, FPGA, embedded systems, and engineering tools.",
    },
  },
  projects: {
    title: "Projects",
    description: "Selected AI, FPGA, embedded, and research projects.",
    metadata: {
      title: "Projects",
      description:
        "Muhammad Umar Khawaja's AI, FPGA, embedded, and engineering projects.",
    },
  },
  contact: {
    title: "Contact",
    description: "Let's connect and build intelligent engineering systems.",
    metadata: {
      title: "Contact",
      description:
        "Contact Neural Scale for AI and engineering freelance services.",
    },
  },
  contributions: {
    title: "Contributions",
    description: "Service work and technical initiatives from Neural Scale.",
    metadata: {
      title: "Contributions",
      description: "Neural Scale service work and technical initiatives.",
    },
  },
  resume: {
    title: "Resume",
    description: "Muhammad Umar Khawaja's resume.",
    metadata: {
      title: "Resume",
      description: "Muhammad Umar Khawaja's resume.",
    },
  },
  blogs: {
    title: "Blogs",
    description:
      "Notes on AI automation, FPGA systems, and engineering delivery.",
    metadata: {
      title: "Blogs",
      description:
        "Neural Scale notes on AI automation, FPGA systems, embedded engineering, and workflow design.",
    },
  },
  experience: {
    title: "Experience",
    description:
      "Hands-on engineering, social development, and technical delivery experience.",
    metadata: {
      title: "Experience",
      description:
        "Muhammad Umar Khawaja's engineering and internship experience timeline.",
    },
  },
};
