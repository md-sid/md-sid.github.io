import type { ImageMetadata } from "astro";
import pvyDrone from "../assets/images/pvy-drone.png";
import nextivityAudio from "../assets/images/nextivity-edge-audio.png";
import sensorlogicRadar from "../assets/images/sensorlogic-radar.png";
import soilPhImage from "../assets/images/soil-ph-satellite.png";
import llmImage from "../assets/images/llm-recommendation.png";
import respirationImage from "../assets/images/contactless-respiration.png";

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
    sourceUrl?: string;
    licenseLabel?: string;
    licenseUrl?: string;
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

  {
    id: "soil-ph-estimation",
    pageUrl: "/projects/soil-ph-estimation/",
    title: "Estimating soil pH from Sentinel-2 time series",
    category: "Published research",
    year: 2026,
    description:
      "Investigating satellite-based soil pH estimation and how predictive models generalize across agricultural fields.",
    image: {
      src: soilPhImage,
      alt:
        "Concept illustration of a satellite observing agricultural fields above a cutaway soil layer.",
      credit:
        "Concept illustration of agricultural remote sensing.",
    },
    details: [
      {
        label: "Approach",
        text: "Developed regression workflows using multi-temporal Sentinel-2 satellite observations to estimate soil pH.",
      },
      {
        label: "Evaluation",
        text: "Evaluated cross-field generalization to examine how models perform beyond the agricultural fields used for training.",
      },
    ],
    tags: [
      "Sentinel-2",
      "Time series",
      "Regression",
      "Cross-field validation",
    ],
    links: [
      {
        label: "Read paper",
        href: "https://doi.org/10.1109/IETC69527.2026.11568639",
      },
    ],
  },

  {
    id: "llm-recommendation-review",
    pageUrl: "/projects/llm-recommendation/",
    title: "Large language models for recommender systems",
    category: "Published review",
    year: 2025,
    description:
      "A coauthored review of how large language models support conversational recommendation, end-to-end recommenders, and recommendation encoders.",
    image: {
      src: llmImage,
      alt:
        "Concept illustration connecting conversation bubbles with a network and recommendation tiles.",
      credit:
        "Concept illustration of language models and recommendation.",
    },
    details: [
      {
        label: "My contribution",
        text:
          "Contributed to Section 4, covering language models and recommendation, and to manuscript editing.",
      },
      {
        label: "Publication",
        text:
          "Published in Discover Artificial Intelligence in 2025.",
      },
    ],
    tags: [
      "Large language models",
      "Recommender systems",
      "Transformers",
      "Conversational AI",
    ],
    links: [
      {
        label: "Read paper",
        href: "https://doi.org/10.1007/s44163-025-00334-5",
      },
    ],
  },

  {
    id: "contactless-respiration",
    pageUrl: "/projects/contactless-respiration/",
    title: "Contactless respiration monitoring",
    category: "Master’s research",
    year: 2021,
    description:
      "Investigated respiratory rate and tidal volume estimation using thermal and LiDAR sensors during my master’s research at Montana State University.",
    image: {
      src: respirationImage,
      alt:
        "Concept illustration of optical sensors observing a reclining figure without attached monitoring equipment.",
      credit:
        "Concept illustration of contactless respiratory sensing.",
    },
    details: [
      {
        label: "Master’s thesis",
        text:
          "Monitoring of Respiratory Rate and Tidal Volume via Touchless Thermal and Lidar Sensors.",
      },
      {
        label: "Research focus",
        text:
          "Combined optical sensing and signal processing to study breathing-related measurements.",
      },
      {
        label: "Related publications",
        text:
          "Coauthored studies published in 2021–2023 on touchless monitoring, sensor configuration, and posture recognition.",
      },
    ],
    tags: [
      "LiDAR",
      "Thermal sensing",
      "Signal processing",
      "Respiratory monitoring",
      "Posture recognition",
    ],
    links: [
      {
        label: "Read related paper",
        href: "https://doi.org/10.1109/AERO53065.2022.9843494",
      },
    ],
  },

  {
    id: "nextivity-embedded-audio",
    pageUrl: "/projects/nextivity-embedded-audio/",
    title: "Acoustic event detection with embedded machine learning",
    category: "Industry experience · Nextivity",
    year: 2025,
    description:
      "Developed a real-time acoustic event detection system during my Machine Learning Software Internship at Nextivity.",
    image: {
      src: nextivityAudio,
      alt:
        "Concept illustration of sound waves reaching a microphone and an embedded processor.",
      credit:
        "Concept illustration of on-device audio processing.",
    },
    details: [
      {
        label: "Role",
        text:
          "Machine Learning Software Intern · July–December 2025.",
      },
      {
        label: "My contribution",
        text:
          "Implemented on-device audio feature extraction and TensorFlow Lite inference on a Silicon Labs microcontroller for gunshot detection.",
      },
      {
        label: "Engineering focus",
        text:
          "Real-time acoustic event detection using TinyML on resource-constrained hardware.",
      },
    ],
    tags: [
      "Embedded ML",
      "TinyML",
      "Audio processing",
      "TensorFlow Lite",
      "Microcontrollers",
    ],
    links: [],
  },
  {
    id: "sensorlogic-radar-posture",
    pageUrl: "/projects/sensorlogic-radar-posture/",
    title: "Human posture recognition with mmWave radar",
    category: "Industry experience · SensorLogic",
    year: 2021,
    description:
      "Developed a real-time radar-based posture detection system for eldercare applications at SensorLogic.",
    image: {
      src: sensorlogicRadar,
      alt:
        "Concept illustration of a radar sensor observing an abstract human silhouette.",
      credit:
        "Concept illustration of radar-based posture sensing.",
    },
    details: [
      {
        label: "Role",
        text:
          "Software Designer and Test Engineer · June–August 2021.",
      },
      {
        label: "My contribution",
        text:
          "Constructed and assembled a posture detection system that combined mmWave radar sensing with machine learning.",
      },
      {
        label: "Engineering focus",
        text:
          "Integrated sensing, classification, and system testing for real-time posture recognition.",
      },
    ],
    tags: [
      "mmWave radar",
      "Machine learning",
      "Posture recognition",
      "Sensor systems",
      "System testing",
    ],
    links: [],
  },
];