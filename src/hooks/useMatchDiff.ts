import { useRef, useEffect, useState } from "react";
import type { Match, MatchDiff } from "../types/match";
import { calculateMatchDiff } from "../utils/matchDiff";

export function useMatchDiff(currentMatches: Match[] | undefined) {
  const previousMatchesRef = useRef<Match[] | undefined>(undefined);

  const [diff, setDiff] = useState<MatchDiff>({
    newMatches: new Set(),
    removedMatches: new Set(),
    existingMatches: new Set(),
  });

  const [displayMatches, setDisplayMatches] = useState<Match[]>([]);

  useEffect(() => {
    if (!currentMatches) return;

    const newDiff = calculateMatchDiff(
      previousMatchesRef.current,
      currentMatches,
    );
    setDiff(newDiff);

    if (newDiff.removedMatches.size > 0 && previousMatchesRef.current) {
      const currentMatchesMap = new Map(currentMatches.map((m) => [m.id, m]));

      const displayList = previousMatchesRef.current.map((prevMatch) => {
        return currentMatchesMap.get(prevMatch.id) || prevMatch;
      });

      currentMatches.forEach((match) => {
        if (newDiff.newMatches.has(match.id)) {
          displayList.push(match);
        }
      });

      setDisplayMatches(displayList);

      const timeout = setTimeout(() => {
        setDisplayMatches(currentMatches);
      }, 2500);

      return () => clearTimeout(timeout);
    } else {
      setDisplayMatches(currentMatches);
    }

    previousMatchesRef.current = currentMatches;
  }, [currentMatches]);

  return {
    diff,
    displayMatches,
  };
}
