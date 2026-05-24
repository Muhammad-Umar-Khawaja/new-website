import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

const logo = "/neural-scale-logo.png";

export const Projects: ProjectInterface[] = [
  {
    id: "full-ai-receptionist-system",
    companyName: "Full AI Receptionist System",
    type: "Professional",
    category: ["AI", "Voice", "Automation", "LLM"],
    shortDescription:
      "Voice-enabled AI receptionist that handles inbound calls, schedules appointments, and responds to FAQs using LLMs and telephony APIs.",
    techStack: ["AI", "Voice", "Automation", "LLM"],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-12-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "Receptionist Workflow",
        description:
          "Inbound calls, appointment handling, and business FAQ automation in one voice-enabled system.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Voice-enabled AI receptionist that handles inbound calls, schedules appointments, and responds to FAQs using LLMs and telephony APIs.",
      ],
      bullets: [
        "Automates front-desk interactions around the clock.",
        "Connects business knowledge, scheduling logic, and voice workflows.",
        "Designed for service businesses that need fast, consistent customer response.",
      ],
    },
  },
  {
    id: "ai-chatbot-platform",
    companyName: "AI Chatbot Platform",
    type: "Professional",
    category: ["AI", "Chatbot", "NLP"],
    shortDescription:
      "Conversational AI chatbot with custom knowledge base, deployable on websites and messaging platforms.",
    techStack: ["AI", "Chatbot", "NLP"],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-12-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "Knowledge Base Chat",
        description:
          "Custom-trained answers for websites, WhatsApp, and application workflows.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Conversational AI chatbot with custom knowledge base, deployable on websites and messaging platforms.",
      ],
      bullets: [
        "Trained on business data for context-aware responses.",
        "Supports website and messaging-platform deployments.",
        "Built for practical support, lead capture, and workflow handoff.",
      ],
    },
  },
  {
    id: "ascon-cryptography-on-de10",
    companyName: "ASCON Cryptography on DE10",
    type: "Personal",
    category: ["FPGA", "Verilog", "Cryptography", "DE10"],
    shortDescription:
      "Hardware implementation of the ASCON lightweight cryptographic algorithm on Intel DE10 FPGA using Verilog. Focused on low-latency, resource-efficient secure computation.",
    techStack: ["FPGA", "Verilog", "Cryptography", "DE10"],
    startDate: new Date("2025-06-01"),
    endDate: new Date("2025-08-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "Hardware Crypto Core",
        description:
          "Verilog RTL implementation targeting resource-efficient secure computation on DE10.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Hardware implementation of the ASCON lightweight cryptographic algorithm on Intel DE10 FPGA using Verilog. Focused on low-latency, resource-efficient secure computation.",
      ],
      bullets: [
        "Implemented lightweight cryptographic datapaths in RTL.",
        "Targeted low-latency execution on Intel DE10 hardware.",
        "Balanced resource usage with secure computation requirements.",
      ],
    },
  },
  {
    id: "vga-visualization-on-de1-soc",
    companyName: "VGA Visualization on DE1-SoC",
    type: "Personal",
    category: ["FPGA", "Verilog", "VGA", "DE1-SoC"],
    shortDescription:
      "Implemented VGA visualization algorithms including Bresenham Circle Drawing on Intel DE1-SoC by integrating FSMs with datapath modules.",
    techStack: ["FPGA", "Verilog", "VGA", "DE1-SoC"],
    startDate: new Date("2025-06-01"),
    endDate: new Date("2025-08-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "VGA Drawing Pipeline",
        description:
          "FSM and datapath integration for hardware-rendered visualization algorithms.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Implemented VGA visualization algorithms including Bresenham Circle Drawing on Intel DE1-SoC by integrating FSMs with datapath modules.",
      ],
      bullets: [
        "Built FSM-controlled visualization hardware.",
        "Integrated datapath modules with VGA controller timing.",
        "Validated drawing logic on Intel DE1-SoC.",
      ],
    },
  },
  {
    id: "motor-rul-prediction-ml",
    companyName: "Motor RUL Prediction (ML)",
    type: "Personal",
    category: ["MATLAB", "Machine Learning", "Predictive Maintenance"],
    shortDescription:
      "Predictive maintenance system for electric motors using MATLAB machine learning - feature extraction and degradation pattern analysis to estimate remaining useful life.",
    techStack: ["MATLAB", "Machine Learning", "Predictive Maintenance"],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-05-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "Remaining Useful Life Analysis",
        description:
          "Feature extraction and degradation modeling for electric motor maintenance.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Predictive maintenance system for electric motors using MATLAB machine learning - feature extraction and degradation pattern analysis to estimate remaining useful life.",
      ],
      bullets: [
        "Analyzed motor degradation patterns from signal features.",
        "Estimated remaining useful life with MATLAB machine learning workflows.",
        "Focused on practical predictive maintenance decisions.",
      ],
    },
  },
  {
    id: "underwater-acoustic-communication-system",
    companyName: "Underwater Acoustic Communication System",
    type: "Personal",
    category: ["Research", "Signal Processing", "Acoustics"],
    shortDescription:
      "Research project designing an underwater acoustic communication system using adaptive and cognitive transmission techniques with full signal processing and performance analysis.",
    techStack: ["Research", "Signal Processing", "Acoustics"],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-12-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "Adaptive Acoustic Link",
        description:
          "Signal processing and performance analysis for underwater communication constraints.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Research project designing an underwater acoustic communication system using adaptive and cognitive transmission techniques with full signal processing and performance analysis.",
      ],
      bullets: [
        "Modeled underwater acoustic transmission behavior.",
        "Explored adaptive and cognitive communication techniques.",
        "Evaluated system performance through signal processing analysis.",
      ],
    },
  },
  {
    id: "discrete-ic-based-cpu",
    companyName: "Discrete IC-Based CPU",
    type: "Personal",
    category: ["Digital Design", "Hardware", "CPU"],
    shortDescription:
      "Designed and built a microcontroller-like CPU from discrete ICs including registers, EEPROM, counters, and adders with hardwired control logic.",
    techStack: ["Digital Design", "Hardware", "CPU"],
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-12-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "Hardwired CPU Architecture",
        description:
          "Discrete registers, counters, EEPROM control, and arithmetic logic wired into a working CPU model.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Designed and built a microcontroller-like CPU from discrete ICs including registers, EEPROM, counters, and adders with hardwired control logic.",
      ],
      bullets: [
        "Built processor-style control logic using discrete ICs.",
        "Integrated registers, EEPROM, counters, and adders.",
        "Demonstrated core digital design and computer architecture principles.",
      ],
    },
  },
  {
    id: "goblin-run-2d-game",
    companyName: "Goblin Run (2D Game)",
    type: "Personal",
    category: ["C++", "Raylib", "Game Dev"],
    shortDescription:
      "Complete side-scrolling platformer built in C++/Raylib with dynamic enemies, collision detection, state-based game logic, and level progression.",
    techStack: ["C++", "Raylib", "Game Dev"],
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-12-01"),
    companyLogoImg: logo,
    pagesInfoArr: [
      {
        title: "Platformer Gameplay",
        description:
          "State-based game logic, collision handling, dynamic enemies, and level progression.",
        imgArr: [logo],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Complete side-scrolling platformer built in C++/Raylib with dynamic enemies, collision detection, state-based game logic, and level progression.",
      ],
      bullets: [
        "Implemented collision detection and state-based gameplay.",
        "Built dynamic enemy behavior and level progression.",
        "Used C++ and Raylib for a complete 2D game loop.",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
