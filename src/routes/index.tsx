import { createFileRoute } from "@tanstack/react-router";
import { useMatches } from "../hooks/useMatches";
import { useMatchDiff } from "../hooks/useMatchDiff";
import { StatusBar } from "../components/StatusBar";
import { MatchList } from "../components/MatchList";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { data, isLoading, isError, error, dataUpdatedAt, isRefetching } =
    useMatches();
  const { diff, displayMatches } = useMatchDiff(data?.matches);

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-500 mb-2">
            Error Loading Matches
          </h2>
          <p className="text-gray-400">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary mt-4"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {!isLoading && (
        <StatusBar
          lastUpdate={new Date(dataUpdatedAt)}
          matchCount={displayMatches.length}
          isRefetching={isRefetching}
        />
      )}

      <main className="max-w-7xl mx-auto px-2 py-2">
        <MatchList matches={displayMatches} diff={diff} isLoading={isLoading} />
      </main>
    </div>
  );
}
