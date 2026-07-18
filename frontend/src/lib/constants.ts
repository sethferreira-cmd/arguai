import { Personality, Difficulty } from "../types";

export const PERSONALITIES: { value: Personality; label: string; description: string }[] = [
  { value: "PROFESSOR", label: "Professor", description: "Analytical, principled, calm." },
  { value: "LAWYER", label: "Lawyer", description: "Sharp, strategic, persuasive." },
  { value: "DEVILS_ADVOCATE", label: "Devil's Advocate", description: "Provocative, relentless." },
  { value: "SOCRATIC", label: "Socratic Teacher", description: "Probing questions over assertions." },
];

export const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "EXPERT", label: "Expert" },
];

export const TOKEN_KEY = "arguai_token";
