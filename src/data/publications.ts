export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  kind: "Journal article" | "Review article" | "Conference paper";
  summary: string;
  doiUrl: string;
}

export const publications: Publication[] = [
  {
    id: "soil-ph-sentinel-2026",
    title:
      "Multi-Temporal Sentinel-2 Based Soil pH Estimation with Cross-Field Validation",
    authors: "S. B. Nesar, B. M. Whitaker, and P. W. Nugent",
    venue:
      "2026 Intermountain Engineering, Technology and Computing (IETC), pp. 1–6",
    year: 2026,
    kind: "Conference paper",
    summary:
      "Examines soil pH estimation from multi-temporal Sentinel-2 imagery with cross-field validation.",
    doiUrl: "https://doi.org/10.1109/IETC69527.2026.11568639",
  },
  {
    id: "llm-recommendation-review-2025",
    title:
      "A review of large language models and the recommendation task",
    authors: "J. Munson, T. Cuezze, S. Nesar, and D. Zosso",
    venue: "Discover Artificial Intelligence, 5, 203",
    year: 2025,
    kind: "Review article",
    summary:
      "Reviews conversational recommendation, LLMs as end-to-end recommenders, and language models as encoders for recommendation.",
    doiUrl: "https://doi.org/10.1007/s44163-025-00334-5",
  },
  {
    id: "pvy-hyperspectral-2025",
    title:
      "Unmanned Aerial Vehicle-Based Hyperspectral Imaging for Potato Virus Y Detection: Machine Learning Insights",
    authors:
      "S. B. Nesar, P. W. Nugent, N. K. Zidack, and B. M. Whitaker",
    venue: "Remote Sensing, 17(10), 1735",
    year: 2025,
    kind: "Journal article",
    summary:
      "Investigates early-season Potato Virus Y detection using UAV hyperspectral imagery and machine learning.",
    doiUrl: "https://doi.org/10.3390/rs17101735",
  },
];