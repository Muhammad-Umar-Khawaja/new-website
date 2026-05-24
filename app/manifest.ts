import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Neural Scale – AI & Engineering Freelance Services",
    short_name: "Neural Scale",
    description: "Neural Scale – AI & Engineering Freelance Services",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    icons: [
      {
        src: "/neural-scale-logo.png",
        sizes: "1024x1024",
        type: "image/png",
      },
      {
        src: "/neural-scale-logo.png",
        sizes: "1024x1024",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: [
      "portfolio",
      "ai",
      "engineering services",
      "machine learning",
      "fpga",
      "automation",
    ],
    lang: "en",
    dir: "ltr",
    scope: "/",
  };
}
