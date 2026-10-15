export interface Project {
  id: string;
  title: string;
  category: string;
  year: number;
  description: string;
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
      "Investigating early-season Potato Virus Y detection using field-collected UAV hyperspectral imagery. The study compares machine learning and deep learning approaches and examines informative spectral regions for identifying infected potato plants.",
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