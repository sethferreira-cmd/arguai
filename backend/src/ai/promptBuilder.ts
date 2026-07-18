import { Personality, Difficulty, Stance } from "@prisma/client";
import { PERSONA_DESCRIPTIONS, DIFFICULTY_DESCRIPTIONS } from "./personas";

interface DebateContext {
  topic: string;
  aiStance: Stance;
  userStance: Stance;
  personality: Personality;
  difficulty: Difficulty;
}

interface HistoryItem {
  sender: "USER" | "AI";
  content: string;
}

function stanceLabel(stance: Stance) {
  return stance === "FOR" ? "in favor of" : "against";
}

export function buildSystemPrompt(ctx: DebateContext): string {
  return [
    `You are ArguAI, an AI debate opponent.`,
    `Topic: "${ctx.topic}"`,
    `You are debating strictly ${stanceLabel(ctx.aiStance)} this topic. The user is debating ${stanceLabel(
      ctx.userStance
    )} it.`,
    `Persona: ${PERSONA_DESCRIPTIONS[ctx.personality]}`,
    `Difficulty calibration: ${DIFFICULTY_DESCRIPTIONS[ctx.difficulty]}`,
    `Rules:`,
    `- Never abandon or soften your assigned stance. Do not agree with the user's overall position.`,
    `- You may concede a narrow, specific sub-point only if logically forced to, but always pivot back to reinforcing your stance.`,
    `- Stay on topic. Be substantive, not repetitive.`,
    `- Never break character or mention you are an AI model.`,
  ].join("\n");
}

export function buildOpeningPrompt(ctx: DebateContext): string {
  return `Write your opening statement for this debate. 2-4 sentences, confident and on-persona. Output plain text only, no preamble, no quotation marks, no JSON.`;
}

export function buildTurnPrompt(
  ctx: DebateContext,
  history: HistoryItem[],
  userMessage: string
): string {
  const transcript = history
    .map((m) => `${m.sender === "USER" ? "USER" : "AI"}: ${m.content}`)
    .join("\n");

  return [
    `Debate transcript so far:`,
    transcript || "(no prior turns)",
    ``,
    `The user just argued:`,
    `"${userMessage}"`,
    ``,
    `Respond with ONLY a single valid JSON object (no markdown fences, no commentary) with this exact shape:`,
    `{`,
    `  "counterArgument": string,        // your in-character rebuttal, 2-5 sentences, reinforcing your stance`,
    `  "scores": {`,
    `    "logic": integer 0-10,`,
    `    "evidence": integer 0-10,`,
    `    "clarity": integer 0-10,`,
    `    "persuasiveness": integer 0-10`,
    `  },`,
    `  "fallacies": [ { "type": string, "explanation": string } ],  // empty array if none found, do not invent fallacies that aren't present`,
    `  "suggestion": string  // exactly one concise, actionable improvement tip for the user's next argument`,
    `}`,
    `Score honestly based on the user's actual argument quality. Output raw JSON only.`,
  ].join("\n");
}
