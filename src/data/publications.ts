export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  kind: "Journal article" | "Review article" | "Conference paper";
  summary: string;
  url: string;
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
    url: "https://doi.org/10.1109/IETC69527.2026.11568639",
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
    url: "https://doi.org/10.1007/s44163-025-00334-5",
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
    url: "https://doi.org/10.3390/rs17101735",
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
    url: "https://doi.org/10.1109/IETC57902.2023.10152264",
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
    url: "https://doi.org/10.1109/AERO53065.2022.9843494",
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
    url: "https://doi.org/10.1109/AERO50100.2021.9438154",
  },
  {
    id: "pvy-rgb-instance-segmentation-2026",
    title:
      "Machine Learning-Based Instance Segmentation of Potato Virus Y (PVY) Symptoms in Seed Potato Crops Using RGB Imagery",
    authors:
      "M. S. Hashmi, S. Nesar, W. Zidack, B. M. Whitaker, and P. W. Nugent",
    venue:
      "2026 Intermountain Engineering, Technology and Computing (IETC), pp. 1–6",
    year: 2026,
    kind: "Conference paper",
    summary:
      "Investigates instance segmentation of Potato Virus Y symptoms in seed potato crops using RGB imagery.",
    url: "https://doi.org/10.1109/IETC69527.2026.11568646",
  },
  {
    id: "synthetic-gunshot-acoustics-2024",
    title:
      "A Geometric Approach for Generating Synthetic Gunshot Acoustic Signals",
    authors:
      "S. B. Nesar, B. M. Whitaker, and R. C. Maher",
    venue:
      "AES 8th International Conference on Audio Forensics, Conference Paper 6",
    year: 2024,
    kind: "Conference paper",
    summary:
      "Presents a geometric approach for generating synthetic gunshot acoustic signals from anechoic recordings, accounting for orientation and environmental reflections.",
    url:
      "https://www.montana.edu/rmaher/publications/nesar_whitaker_maher_aesconf_0624_22631.pdf",
  },
  {
    id: "gunshot-recognition-2024",
    title:
      "Machine Learning Analysis on Gunshot Recognition",
    authors:
      "S. B. Nesar, B. M. Whitaker, and R. C. Maher",
    venue:
      "2024 Intermountain Engineering, Technology and Computing (IETC), pp. 249–254",
    year: 2024,
    kind: "Conference paper",
    summary:
      "Evaluates machine learning approaches for recognizing firearm types from gunshot audio signals.",
    url: "https://doi.org/10.1109/IETC61393.2024.10564263",
  },
  {
    id: "pvy-hyperspectral-spie-2024",
    title:
      "Hyperspectral remote sensing approach for rapid detection of potato virus Y",
    authors:
      "S. Nesar, B. Whitaker, N. Zidack, and P. W. Nugent",
    venue:
      "Photonic Technologies in Plant and Agricultural Science, Proceedings of SPIE",
    year: 2024,
    kind: "Conference paper",
    summary:
      "Explores hyperspectral remote sensing for the detection of Potato Virus Y.",
    url: "https://doi.org/10.1117/12.3008344",
  },
  {
    id: "audio-event-recognition-2022",
    title:
      "Audio Event Recognition in Noisy Environments using Power Spectral Density and Dimensionality Reduction",
    authors:
      "M. S. B. Nesar and B. M. Whitaker",
    venue:
      "2022 Intermountain Engineering, Technology and Computing (IETC), pp. 1–5",
    year: 2022,
    kind: "Conference paper",
    summary:
      "Studies audio event recognition in noisy environments using power spectral density features and dimensionality reduction.",
    url: "https://doi.org/10.1109/IETC54973.2022.9796710",
  },
  {
    id: "satellite-k-band-antenna-2018",
    title:
      "Performance Analysis of a Microstrip Patch Antenna for Satellite Communications at K Band",
    authors:
      "N. Chakma, M. M. Farhad, A. J. Islam, S. Chakraborty, M. S. B. Nesar, and M. A. Muktadir",
    venue:
      "2018 21st International Conference of Computer and Information Technology (ICCIT), pp. 1–4",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Investigates a microstrip patch antenna for satellite communication applications in the K band.",
    url: "https://doi.org/10.1109/ICCITECHN.2018.8631952",
  },
  {
    id: "sawtooth-uwb-antenna-2018",
    title:
      "A Sawtooth Shaped CPW Fed UWB Microstrip Patch Antenna for Biotelemetry Applications",
    authors:
      "M. A. Muktadir, M. S. B. Nesar, N. Chakma, A. Biswas, P. Chowdhury, and M. A. Hossain",
    venue:
      "2018 International Conference on Innovations in Science, Engineering and Technology (ICISET), pp. 317–321",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Examines a sawtooth-shaped ultra-wideband microstrip patch antenna for biotelemetry applications.",
    url: "https://doi.org/10.1109/ICISET.2018.8745650",
  },
  {
    id: "slotted-t-antenna-2018",
    title:
      "Design of a Miniaturized Slotted T-Shaped Microstrip Patch Antenna to Detect and Localize Brain Tumor",
    authors:
      "M. S. B. Nesar, N. Chakma, M. A. Muktadir, and A. Biswas",
    venue:
      "2018 International Conference on Innovations in Science, Engineering and Technology (ICISET), pp. 157–162",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Investigates a miniaturized slotted T-shaped antenna design for brain-tumor detection and localization research.",
    url: "https://doi.org/10.1109/ICISET.2018.8745566",
  },
  {
    id: "android-health-monitoring-2018",
    title:
      "Design, Development and Performance Analysis of a Low-Cost Health-Care Monitoring System using an Android Application",
    authors:
      "A. J. Islam, M. M. Farhad, S. S. Alam, S. Chakraborty, M. M. Hasan, and M. S. B. Nesar",
    venue:
      "2018 International Conference on Innovations in Science, Engineering and Technology (ICISET), pp. 401–406",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Presents the design and evaluation of a low-cost healthcare monitoring system using an Android application.",
    url: "https://doi.org/10.1109/ICISET.2018.8745598",
  },
  {
    id: "uwb-biotelemetry-2018",
    title:
      "Performance Studies of UWB Microstrip Antenna for Multipurpose Biotelemetry Applications",
    authors:
      "S. Chakraborty, A. J. Islam, M. M. Farhad, M. M. Hasan, M. S. B. Nesar, and M. A. Rahaman",
    venue:
      "2018 International Conference on Innovations in Science, Engineering and Technology (ICISET), pp. 322–327",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Studies the performance of an ultra-wideband microstrip antenna for biotelemetry applications.",
    url: "https://doi.org/10.1109/ICISET.2018.8745572",
  },
  {
    id: "multiband-array-antenna-2018",
    title:
      "Design and Performance Analysis of a Multiband Microstrip Patch Array Antenna at Ku and K Band",
    authors:
      "M. M. Farhad, A. J. Islam, M. S. B. Nesar, S. Chakraborty, M. M. Hasan, and M. A. Hossain",
    venue:
      "2018 International Conference on Innovations in Science, Engineering and Technology (ICISET), pp. 384–389",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Presents the design and performance analysis of a multiband microstrip patch array antenna operating in the Ku and K bands.",
    url: "https://doi.org/10.1109/ICISET.2018.8745557",
  },
  {
    id: "dual-mode-medical-antenna-2018",
    title:
      "Performance Analysis of a Compact Dual-Mode Antenna Operating at UWB and ISM Band for Wireless Medical Applications",
    authors:
      "M. M. Farhad, A. J. Islam, S. Chakraborty, M. S. B. Nesar, M. A. Siddique, and N. Chakma",
    venue:
      "2018 International Conference on Innovations in Science, Engineering and Technology (ICISET), pp. 211–216",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Investigates a compact dual-mode antenna operating in ultra-wideband and ISM bands for wireless medical applications.",
    url: "https://doi.org/10.1109/ICISET.2018.8745633",
  },
  {
    id: "on-body-matched-antenna-2018",
    title:
      "A Compact Microstripline-Fed On-Body Matched Antenna for Wireless Medical Applications",
    authors:
      "A. Biswas, S. B. Nesar, A. Muktadir, A. J. Islam, and N. Chakma",
    venue:
      "2018 4th International Conference on Electrical Engineering and Information & Communication Technology (iCEEiCT), pp. 426–431",
    year: 2018,
    kind: "Conference paper",
    summary:
      "Examines a compact microstripline-fed antenna designed for on-body wireless medical applications.",
    url: "https://doi.org/10.1109/CEEICT.2018.8628045",
  },
];