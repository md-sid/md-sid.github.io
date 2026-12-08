import { montanaTechAppointment } from "./teaching";

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
  teachingUrl?: string;
}

export const experience: Experience[] = [
  {
    id: "msu-research",
    role: "Research Engineer",
    organization: "Montana State University",
    period: "May 2020 – Present",
    highlights: [
      "Developed machine learning pipelines for UAV hyperspectral imagery, including preprocessing, feature engineering, training, and evaluation for Potato Virus Y detection.",
      "Built satellite-data regression workflows for soil pH estimation and evaluated generalization across agricultural fields.",
      "Applied machine learning and signal processing to gunshot recognition and LiDAR-based respiratory monitoring.",
    ],
  },
  {
    id: montanaTechAppointment.id,
    role: `${montanaTechAppointment.role} of ${montanaTechAppointment.department}`,
    organization: montanaTechAppointment.institution,
    period: montanaTechAppointment.period,
    highlights: [],
    teachingUrl: `/teaching/#${montanaTechAppointment.id}`,
  },
  {
    id: "nextivity-internship",
    role: "Machine Learning Software Intern",
    organization: "Nextivity, Inc.",
    period: "Jul 2025 – Dec 2025",
    highlights: [
      "Developed real-time acoustic event detection using TinyML on a Silicon Labs microcontroller.",
      "Implemented on-device audio feature extraction and TensorFlow Lite inference workflows.",
    ],
  },
  {
    id: "sensorlogic-engineering",
    role: "Software Designer and Test Engineer",
    organization: "SensorLogic Inc.",
    period: "Jun 2021 – Aug 2021",
    highlights: [
      "Developed a real-time mmWave radar posture detection system for eldercare, integrating sensing, machine learning classification, and testing.",
    ],
  },
  {
    id: "pciu-teaching",
    role: "Lecturer",
    organization: "Port City International University",
    period: "Sep 2017 – Jul 2019",
    highlights: [
      "Taught undergraduate engineering courses and supervised 21 senior thesis students.",
    ],
  },
];
