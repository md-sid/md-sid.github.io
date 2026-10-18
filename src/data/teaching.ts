export interface TeachingRole {
  id: string;
  role: string;
  institution: string;
  department: string;
  period: string;
  description: string;
  courseLabel: string;
  courses: string[];
  highlights: string[];
}

export const teaching: TeachingRole[] = [
  {
    id: "msu-course-facilitation",
    role: "Course Facilitator",
    institution: "Montana State University",
    department: "Electrical Engineering",
    period: "August 2019 – May 2022",
    description:
      "Supported electrical engineering instruction and worked with students across a range of class sizes.",
    courseLabel: "Courses supported",
    courses: [
      "Introduction to Electrical Fundamentals",
      "Electronics",
      "Circuits II",
      "Signals and System Analysis",
      "Digital Signal Processing",
    ],
    highlights: [
      "Helped students understand electrical engineering concepts through instructional support.",
      "Supported coursework spanning circuits, electronics, and signal processing.",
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