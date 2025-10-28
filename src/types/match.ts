export interface Match {
  id: string;
  sport: "football" | "basketball" | "tennis";
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: "upcoming" | "live" | "finished";
  matchTime: string;
  league: string;
  venue: string;
  source: string;
  lastUpdated: string;
}

export interface MatchesResponse {
  matches: Match[];
  success: boolean;
}

export interface MatchDiff {
  newMatches: Set<string>;
  removedMatches: Set<string>;
  existingMatches: Set<string>;
}

export interface FilterState {
  selectedLeagues: string[];
  selectedSports: string[];
  selectedStatuses: string[];
  searchQuery: string;
  showFavoritesOnly: boolean;
}

export type SortOption = "time-asc" | "time-desc" | "league" | "score";
