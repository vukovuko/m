import { MatchCard } from "./MatchCard";
import type { Match, MatchDiff } from "../types/match";

interface MatchListProps {
  matches: Match[];
  diff: MatchDiff;
  isLoading?: boolean;
  isFavorite?: (matchId: string) => boolean;
  onToggleFavorite?: (matchId: string) => void;
}

export function MatchList({
  matches,
  diff,
  isLoading,
  isFavorite,
  onToggleFavorite,
}: MatchListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading matches...</p>
        </div>
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">No matches found</p>
        <p className="text-gray-500 text-sm mt-2">
          Matches will appear here when they become available
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {matches.map((match) => {
        const isNew = diff.newMatches.has(match.id);
        const isRemoving = diff.removedMatches.has(match.id);

        return (
          <MatchCard
            key={match.id}
            match={match}
            isNew={isNew}
            isRemoving={isRemoving}
            isFavorite={isFavorite?.(match.id)}
            onToggleFavorite={
              onToggleFavorite ? () => onToggleFavorite(match.id) : undefined
            }
          />
        );
      })}
    </div>
  );
}
