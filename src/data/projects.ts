import type { ImageMetadata } from "astro";
import pvyDrone from "../assets/images/pvy-drone.png";

export interface Project {
  id: string;
  pageUrl?: string;
  title: string;
  category: string;
  year: number;
  description: string;

  image?: {
    src: ImageMetadata;
    alt: string;
    credit: string;
    sourceUrl: string;
    licenseLabel: string;
    licenseUrl: string;
  };

  details?: {
    label: string;
    text: string;
  }[];

  tags: string[];

  links: {
    label: string;
    href: string;
  }[];
}

export const projects: Project[] = [
  {
    id: "pvy-detection",
    pageUrl: "/projects/pvy-detection/",
    title: "Potato Virus Y detection from UAV hyperspectral imagery",
    category: "Published research",
    year: 2025,

    description:
      "Investigating early-season Potato Virus Y detection using UAV hyperspectral imagery and machine learning.",

    image: {
      src: pvyDrone,
      alt: "Research drone carrying a hyperspectral camera beside the experimental field.",
      credit: "Nesar, Nugent, Zidack & Whitaker (2025), Figure 2. Cropped.",
      sourceUrl: "https://doi.org/10.3390/rs17101735",
      licenseLabel: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },

    details: [
      {
        label: "Approach",
        text: "Classified hyperspectral pixels using ELISA-based labels, comparing conventional machine learning models with neural networks.",
      },
      {
        label: "Key finding",
        text: "The CNN achieved 83.1% recall and 23.4% precision for infected pixels on the normalized susceptible-only test set, highlighting a sensitivity–false-positive tradeoff.",
      },
    ],

    tags: [
      "Hyperspectral imaging",
      "UAV",
      "Classification",
      "Precision agriculture",
    ],

    links: [
      {
        label: "Read paper",
        href: "https://doi.org/10.3390/rs17101735",
      },
      {
        label: "View research code",
        href: "https://github.com/BMW-lab-MSU/pvy_detection",
      },
    ],
  },
];