import { useState, useMemo } from "react";
import type { Match, FilterState, SortOption } from "../types/match";

export function useFilters(matches: Match[], favorites: Set<string>) {
  const [filters, setFilters] = useState<FilterState>({
    selectedLeagues: [],
    selectedSports: [],
    selectedStatuses: [],
    searchQuery: "",
    showFavoritesOnly: false,
  });

  const [sortBy, setSortBy] = useState<SortOption>("time-asc");

  const filterOptions = useMemo(() => {
    const leagues = new Set<string>();
    const sports = new Set<string>();
    const statuses = new Set<string>();

    matches.forEach((match) => {
      leagues.add(match.league);
      sports.add(match.sport);
      statuses.add(match.status);
    });

    return {
      leagues: Array.from(leagues).sort(),
      sports: Array.from(sports).sort(),
      statuses: Array.from(statuses).sort(),
    };
  }, [matches]);

  const filteredMatches = useMemo(() => {
    let result = matches.filter((match) => {
      if (
        filters.selectedLeagues.length > 0 &&
        !filters.selectedLeagues.includes(match.league)
      ) {
        return false;
      }

      if (
        filters.selectedSports.length > 0 &&
        !filters.selectedSports.includes(match.sport)
      ) {
        return false;
      }

      if (
        filters.selectedStatuses.length > 0 &&
        !filters.selectedStatuses.includes(match.status)
      ) {
        return false;
      }

      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const homeTeam = match.homeTeam.toLowerCase();
        const awayTeam = match.awayTeam.toLowerCase();
        if (!homeTeam.includes(query) && !awayTeam.includes(query)) {
          return false;
        }
      }

      if (filters.showFavoritesOnly && !favorites.has(match.id)) {
        return false;
      }

      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case "time-asc":
          return (
            new Date(a.matchTime).getTime() - new Date(b.matchTime).getTime()
          );
        case "time-desc":
          return (
            new Date(b.matchTime).getTime() - new Date(a.matchTime).getTime()
          );
        case "league":
          return a.league.localeCompare(b.league);
        case "score": {
          const aTotal = a.homeScore + a.awayScore;
          const bTotal = b.homeScore + b.awayScore;
          return bTotal - aTotal;
        }
        default:
          return 0;
      }
    });

    return result;
  }, [matches, filters, sortBy, favorites]);

  return {
    filters,
    setFilters,
    sortBy,
    setSortBy,
    filterOptions,
    filteredMatches,
  };
}
