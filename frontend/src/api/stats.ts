import apiClient from "./axios";
import { StatsOverview, FallacyStat, ProgressPoint } from "../types";

export async function getOverviewRequest() {
  const res = await apiClient.get<StatsOverview>("/stats/overview");
  return res.data;
}

export async function getFallacyStatsRequest() {
  const res = await apiClient.get<{ fallacies: FallacyStat[] }>("/stats/fallacies");
  return res.data.fallacies;
}

export async function getProgressRequest() {
  const res = await apiClient.get<{ progress: ProgressPoint[] }>("/stats/progress");
  return res.data.progress;
}
