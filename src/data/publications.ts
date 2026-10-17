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
    {
    id: "respiratory-posture-2023",
    title:
      "Supine and Lateral Recumbent Posture Recognition for Improving Automatic Respiratory Measurements",
    authors:
      "S. Nesar, B. Hill, R. Stapley, and B. M. Whitaker",
    venue:
      "2023 Intermountain Engineering, Technology and Computing (IETC), pp. 215–219",
    year: 2023,
    kind: "Conference paper",
    summary:
      "Investigates posture recognition to support automatic respiratory measurements, focusing on supine and lateral recumbent positions.",
    doiUrl: "https://doi.org/10.1109/IETC57902.2023.10152264",
  },
  {
    id: "touchless-respiratory-improvements-2022",
    title:
      "Improving Touchless Respiratory Monitoring via LiDAR Orientation and Thermal Imaging",
    authors:
      "M. S. B. Nesar, K. Trippe, R. Stapley, B. M. Whitaker, and B. Hill",
    venue:
      "2022 IEEE Aerospace Conference (AERO), pp. 1–8",
    year: 2022,
    kind: "Conference paper",
    summary:
      "Examines LiDAR orientation and thermal imaging as approaches to improving touchless respiratory monitoring.",
    doiUrl: "https://doi.org/10.1109/AERO53065.2022.9843494",
  },
  {
    id: "touchless-respiratory-monitor-2021",
    title:
      "Touchless Respiratory Monitor Preliminary Data and Results",
    authors:
      "B. Hill, R. Stapley, M. S. B. Nesar, and B. M. Whitaker",
    venue:
      "2021 IEEE Aerospace Conference, pp. 1–7",
    year: 2021,
    kind: "Conference paper",
    summary:
      "Presents preliminary data and results from a touchless respiratory monitoring system.",
    doiUrl: "https://doi.org/10.1109/AERO50100.2021.9438154",
  },
];