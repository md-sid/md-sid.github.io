export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  doiUrl: string;
}

export const publications: Publication[] = [
  {
    id: "pvy-hyperspectral-2025",
    title:
      "Unmanned Aerial Vehicle-Based Hyperspectral Imaging for Potato Virus Y Detection: Machine Learning Insights",
    authors:
      "S. B. Nesar, P. W. Nugent, N. K. Zidack, and B. M. Whitaker",
    venue: "Remote Sensing, 17(10), 1735",
    year: 2025,
    doiUrl: "https://doi.org/10.3390/rs17101735",
  },
];