import { format } from "date-fns";
import type { Match } from "../types/match";

interface MatchCardProps {
  match: Match;
  isNew?: boolean;
  isRemoving?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function MatchCard({
  match,
  isNew = false,
  isRemoving = false,
  isFavorite = false,
  onToggleFavorite,
}: MatchCardProps) {
  const matchTime = format(new Date(match.matchTime), "HH:mm");

  const statusClass = {
    live: "status-badge-live",
    upcoming: "status-badge-upcoming",
    finished: "status-badge-finished",
  }[match.status];

  return (
    <div
      className={`
        match-card relative
        ${isNew ? "match-card-new" : ""}
        ${isRemoving ? "match-card-removing" : ""}
      `}
    >
      {onToggleFavorite && (
        <button
          onClick={onToggleFavorite}
          className="favorite-star"
          style={{
            color: isFavorite
              ? "var(--color-mozzart-orange)"
              : "var(--color-text-muted)",
          }}
          aria-label={isFavorite ? "Ukloni iz favorita" : "Dodaj u favorite"}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      )}
      <div className="flex items-center gap-4">
        <div className="shrink-0 w-28">
          <div className="text-xs text-secondary">{match.league}</div>
          <div className="text-xs text-muted">{matchTime}</div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="text-sm text-primary truncate">{match.homeTeam}</div>
          <div className="text-sm text-primary truncate">{match.awayTeam}</div>
        </div>

        <div className="shrink-0 text-right w-12">
          <div className="text-lg font-bold text-orange">{match.homeScore}</div>
          <div className="text-lg font-bold text-orange">{match.awayScore}</div>
        </div>

        <div className="shrink-0 w-20 flex items-center justify-center">
          <span className={`status-badge ${statusClass}`}>
            {match.status === "live"
              ? "UŽIVO"
              : match.status === "upcoming"
                ? "NAJAVA"
                : "ZAVRŠENO"}
          </span>
        </div>
      </div>
    </div>
  );
}
