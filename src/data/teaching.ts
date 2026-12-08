export interface TeachingRole {
  id: string;
  role: string;
  institution: string;
  department: string;
  period: string;
  description?: string;
  courseLabel: string;
  courses: string[];
  highlights?: string[];
}

export const montanaTechAppointment: TeachingRole = {
  id: "montana-tech-visiting-professor",
  role: "Visiting Professor",
  institution: "Montana Tech",
  department: "Electrical Engineering",
  period: "From January 2027",
  courseLabel: "Spring 2027 courses",
  courses: [
    "Introduction to Electrical Fundamentals",
    "Microprocessor Hardware and Software Systems",
  ],
};

export const teaching: TeachingRole[] = [
  montanaTechAppointment,
  {
    id: "msu-course-facilitation",
    role: "Course Facilitator",
    institution: "Montana State University",
    department: "Electrical Engineering",
    period: "August 2019 – May 2022",
    description:
      "Worked as a course facilitator for undergraduate electrical engineering courses.",
    courseLabel: "Courses supported",
    courses: [
      "Introduction to Electrical Fundamentals",
      "Electronics",
      "Circuits II",
      "Signals and System Analysis",
      "Digital Signal Processing",
    ],
    highlights: [
      "Provided instructional support in circuits, electronics, and signal processing.",
    ],
  },
  {
    id: "pciu-lecturer",
    role: "Lecturer",
    institution: "Port City International University",
    department: "Electrical and Electronic Engineering",
    period: "September 2017 – July 2019",
    description:
      "Taught undergraduate engineering courses and supervised senior students completing their thesis work.",
    courseLabel: "Teaching areas",
    courses: [
      "Circuits",
      "Electronics",
      "Microprocessors",
      "Communication",
    ],
    highlights: [
      "Supervised 21 senior undergraduate students through their thesis work.",
      "Mentored students involved in the IEEE student branch and Robotics Club.",
    ],
  },
];
