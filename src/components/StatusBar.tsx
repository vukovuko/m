import { format } from "date-fns";

interface StatusBarProps {
  lastUpdate: Date;
  matchCount: number;
  isRefetching?: boolean;
}

export function StatusBar({
  lastUpdate,
  matchCount,
  isRefetching,
}: StatusBarProps) {
  return (
    <div className="bg-mozzart-card border-b border-gray-700 px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-medium text-white">
            {matchCount} {matchCount === 1 ? "match" : "matches"}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {isRefetching && (
            <div className="flex items-center gap-2 text-orange-500">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <span>Refreshing...</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-gray-400">
            <span>Last update:</span>
            <span className="font-medium text-white">
              {format(lastUpdate, "HH:mm:ss")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-300 font-medium">LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
