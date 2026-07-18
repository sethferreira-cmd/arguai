import apiClient from "./axios";
import { Message } from "../types";

export async function sendMessageRequest(debateId: string, content: string) {
  const res = await apiClient.post<{ userMessage: Message; aiMessage: Message }>(
    `/debates/${debateId}/messages`,
    { content }
  );
  return res.data;
}
