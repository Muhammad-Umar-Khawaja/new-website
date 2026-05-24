import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@Muhammad-Umar-Khawaja",
    icon: Icons.gitHub,
    link: "https://github.com/Muhammad-Umar-Khawaja",
  },
  {
    name: "Gmail",
    username: "mkhawaja.bee23seecs",
    icon: Icons.gmail,
    link: "mailto:mkhawaja.bee23seecs@seecs.edu.pk",
  },
];
