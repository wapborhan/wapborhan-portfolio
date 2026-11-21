import React from "react";
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/icons/BrandIcons";
import { Mail } from "lucide-react";

export type IconItem = {
  name: string;
  link: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

export const iconsData: IconItem[] = [
  {
    name: "Facebook",
    icon: FacebookIcon,
    link: "https://www.facebook.com/wapborhan",
  },
  {
    name: "Github",
    icon: GithubIcon,
    link: "https://www.github.com/wapborhan",
  },
  {
    name: "Linkedin",
    icon: LinkedinIcon,
    link: "https://www.linkedin.com/in/wapborhan",
  },
  {
    name: "Twitter",
    icon: TwitterIcon,
    link: "https://www.twitter.com/wapborhan",
  },
  {
    name: "Mail",
    icon: Mail,
    link: "mailto:borhaninfos@gmail.com",
  },
];
