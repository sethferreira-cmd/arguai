import apiClient from "./axios";
import { Debate, Message, Personality, Difficulty, Stance } from "../types";

export async function createDebateRequest(data: {
  topic: string;
  userStance: Stance;
  personality: Personality;
  difficulty: Difficulty;
}) {
  const res = await apiClient.post<{ debate: Debate; openingMessage: Message }>(
    "/debates",
    data
  );
  return res.data;
}

export async function listDebatesRequest(page = 1, pageSize = 10) {
  const res = await apiClient.get<{ debates: Debate[]; total: number }>("/debates", {
    params: { page, pageSize },
  });
  return res.data;
}

export async function getDebateRequest(id: string) {
  const res = await apiClient.get<{ debate: Debate }>(`/debates/${id}`);
  return res.data.debate;
}

export async function endDebateRequest(id: string) {
  const res = await apiClient.patch<{ debate: Debate }>(`/debates/${id}/end`);
  return res.data.debate;
}

export async function deleteDebateRequest(id: string) {
  await apiClient.delete(`/debates/${id}`);
}
