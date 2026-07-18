import apiClient from "./axios";
import { User } from "../types";

interface AuthResponse {
  user: User;
  token: string;
}

export async function registerRequest(data: { name: string; email: string; password: string }) {
  const res = await apiClient.post<AuthResponse>("/auth/register", data);
  return res.data;
}

export async function loginRequest(data: { email: string; password: string }) {
  const res = await apiClient.post<AuthResponse>("/auth/login", data);
  return res.data;
}

export async function meRequest() {
  const res = await apiClient.get<{ user: User }>("/auth/me");
  return res.data.user;
}
