export interface contributionsInterface {
  repo: string;
  contibutionDescription: string;
  repoOwner: string;
  link: string;
}

export const contributionsUnsorted: contributionsInterface[] = [
  {
    repo: "neural-scale-services",
    contibutionDescription:
      "Neural Scale service work spanning AI automation, chatbot systems, FPGA design, and embedded engineering.",
    repoOwner: "Neural Scale",
    link: "https://github.com/Muhammad-Umar-Khawaja",
  },
];

export const featuredContributions: contributionsInterface[] =
  contributionsUnsorted.slice(0, 3);
