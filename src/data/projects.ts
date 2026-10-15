export interface Project {
  id: string;
  title: string;
  category: string;
  year: number;
  description: string;

  image?: {
    src: string;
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
    title: "Potato Virus Y detection from UAV hyperspectral imagery",
    category: "Published research",
    year: 2025,

    description:
      "Field-based research combining UAV hyperspectral imagery and machine learning to investigate early-season Potato Virus Y detection.",

    image: {
      src: "/images/pvy-drone.jpg",
      alt: "Research drone carrying a hyperspectral camera beside the experimental field.",
      credit: "Nesar, Nugent, Zidack & Whitaker (2025), Figure 2.",
      sourceUrl: "https://doi.org/10.3390/rs17101735",
      licenseLabel: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },

    details: [
      {
        label: "Problem",
        text: "Investigate remote detection of Potato Virus Y to support early-season monitoring of seed potato crops.",
      },
      {
        label: "Approach",
        text: "UAV visible–near-infrared hyperspectral imaging, pixel labels based on ELISA results, and comparisons of conventional machine learning models and neural networks.",
      },
      {
        label: "Findings",
        text: "On normalized susceptible-only test data, the CNN achieved 83.1% recall and 23.4% precision for infected pixels, highlighting the tradeoff between sensitivity and false positives.",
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