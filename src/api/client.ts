import { config } from "../config";
import type { MatchesResponse } from "../types/match";

export async function fetchMatches(): Promise<MatchesResponse> {
  const response = await fetch(`${config.apiBaseUrl}/api/matches`, {
    method: "GET",
    headers: {
      username: config.usernameHeader,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error("API returned success: false");
  }

  return data;
}
