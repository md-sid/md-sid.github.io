import { profile } from "./profile";
import { projects } from "./projects";
import { publications } from "./publications";
import { experience } from "./experience";
import { teaching } from "./teaching";

export interface KnowledgeEntry {
  id: string;
  title: string;
  text: string;
  url: string;
}

export const assistantKnowledge: KnowledgeEntry[] = [
  {
    id: "profile",
    title: `About ${profile.name}`,
    text: [
      `Name: ${profile.name}`,
      `Professional role: ${profile.role}`,
      `Dissertation topic: ${profile.phd.topic}`,
      `Doctoral advisor: ${profile.phd.advisor}`,
    ].join("\n"),
    url: "/",
  },

  {
    id: "contact",
    title: "Contact and professional profiles",
    text: [
      `Contact ${profile.name} through the contact form.`,
      "Use the form for research questions, collaboration, and professional opportunities.",
      `Public email: ${profile.email}`,
      `LinkedIn: ${profile.linkedin}`,
      `Google Scholar: ${profile.scholar}`,
      `GitHub profile: ${profile.github}`,
    ].join("\n"),
    url: profile.contactUrl,
  },

  ...projects.map((project) => ({
    id: `project-${project.id}`,
    title: project.title,
    text: [
      project.title,
      `Year: ${project.year}`,
      project.description,
      ...(project.details ?? []).map(
        (detail) => `${detail.label}: ${detail.text}`,
      ),
      `Topics: ${project.tags.join(", ")}`,
    ].join("\n"),
    url: project.pageUrl ?? "/#work",
  })),

  ...publications.map((publication) => ({
    id: `publication-${publication.id}`,
    title: publication.title,
    text: [
      publication.title,
      `Authors: ${publication.authors}`,
      `Published: ${publication.year}`,
      `Publication type: ${publication.kind}`,
      `Venue: ${publication.venue}`,
      publication.summary,
    ].join("\n"),
    url: publication.url,
  })),

  ...experience.map((item) => ({
    id: `experience-${item.id}`,
    title: `${item.role} at ${item.organization}`,
    text: [
      `Role: ${item.role}`,
      `Organization: ${item.organization}`,
      `Dates: ${item.period}`,
      ...item.highlights,
    ].join("\n"),
    url: "/#experience",
  })),
    ...teaching.map((appointment) => ({
    id: `teaching-${appointment.id}`,
    title: `${appointment.role} at ${appointment.institution}`,
    text: [
      "Teaching and mentorship",
      `Role: ${appointment.role}`,
      `Institution: ${appointment.institution}`,
      `Department: ${appointment.department}`,
      `Dates: ${appointment.period}`,
      ...(appointment.description ? [appointment.description] : []),
      `${appointment.courseLabel}: ${appointment.courses.join(", ")}`,
      ...(appointment.highlights ?? []),
    ].join("\n"),
    url: `/teaching/#${appointment.id}`,
  })),
];
