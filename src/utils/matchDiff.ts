import type { Match, MatchDiff } from "../types/match";

export function calculateMatchDiff(
  previous: Match[] | undefined,
  current: Match[],
): MatchDiff {
  if (!previous) {
    return {
      newMatches: new Set(current.map((m) => m.id)),
      removedMatches: new Set(),
      existingMatches: new Set(),
    };
  }

  const previousIds = new Set(previous.map((m) => m.id));
  const currentIds = new Set(current.map((m) => m.id));

  const newMatches = new Set<string>();
  for (const id of currentIds) {
    if (!previousIds.has(id)) {
      newMatches.add(id);
    }
  }

  const removedMatches = new Set<string>();
  for (const id of previousIds) {
    if (!currentIds.has(id)) {
      removedMatches.add(id);
    }
  }

  const existingMatches = new Set<string>();
  for (const id of currentIds) {
    if (previousIds.has(id)) {
      existingMatches.add(id);
    }
  }

  return {
    newMatches,
    removedMatches,
    existingMatches,
  };
}
