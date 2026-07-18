import { ApiError } from "../utils/ApiError";

export interface ParsedTurnResponse {
  counterArgument: string;
  scores: {
    logic: number;
    evidence: number;
    clarity: number;
    persuasiveness: number;
  };
  fallacies: { type: string; explanation: string }[];
  suggestion: string;
}

function clampScore(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(10, Math.round(n)));
}

function extractJson(raw: string): string {
  const fencedMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fencedMatch) return fencedMatch[1].trim();

  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) {
    throw ApiError.internal("AI response did not contain valid JSON");
  }
  return raw.slice(start, end + 1);
}

export function parseTurnResponse(raw: string): ParsedTurnResponse {
  let parsed: any;

  try {
    parsed = JSON.parse(extractJson(raw));
  } catch {
    throw ApiError.internal("Failed to parse AI response as JSON");
  }

  if (!parsed.counterArgument || !parsed.scores) {
    throw ApiError.internal("AI response missing required fields");
  }

  return {
    counterArgument: String(parsed.counterArgument),
    scores: {
      logic: clampScore(parsed.scores.logic),
      evidence: clampScore(parsed.scores.evidence),
      clarity: clampScore(parsed.scores.clarity),
      persuasiveness: clampScore(parsed.scores.persuasiveness),
    },
    fallacies: Array.isArray(parsed.fallacies)
      ? parsed.fallacies
          .filter((f: any) => f && f.type)
          .map((f: any) => ({
            type: String(f.type),
            explanation: String(f.explanation || ""),
          }))
      : [],
    suggestion: String(parsed.suggestion || ""),
  };
}
