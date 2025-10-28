import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMatches } from "../hooks/useMatches";
import { useMatchDiff } from "../hooks/useMatchDiff";
import { useFavorites } from "../hooks/useFavorites";
import { useFilters } from "../hooks/useFilters";
import { StatusBar } from "../components/StatusBar";
import { MatchList } from "../components/MatchList";
import { Filters } from "../components/Filters";
import { FilterButton } from "../components/FilterButton";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const { data, isLoading, isError, error, dataUpdatedAt, isRefetching } =
    useMatches();
  const { diff, displayMatches } = useMatchDiff(data?.matches);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const {
    filters,
    setFilters,
    sortBy,
    setSortBy,
    filterOptions,
    filteredMatches,
  } = useFilters(displayMatches, favorites);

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

  const activeFilterCount =
    filters.selectedLeagues.length +
    filters.selectedSports.length +
    filters.selectedStatuses.length +
    (filters.searchQuery ? 1 : 0) +
    (filters.showFavoritesOnly ? 1 : 0);

  return (
    <div className="min-h-screen">
      {!isLoading && (
        <StatusBar
          lastUpdate={new Date(dataUpdatedAt)}
          matchCount={filteredMatches.length}
          isRefetching={isRefetching}
        />
      )}

      <div className="flex">
        <aside className="sidebar-desktop">
          <Filters
            filters={filters}
            onFilterChange={setFilters}
            sortBy={sortBy}
            onSortChange={setSortBy}
            options={filterOptions}
            matchCount={filteredMatches.length}
            totalCount={displayMatches.length}
            favoriteCount={favorites.size}
          />
        </aside>

        <main className="flex-1 px-2 py-2">
          <div className="sidebar-mobile-button">
            <FilterButton
              activeCount={activeFilterCount}
              onClick={() => setShowMobileFilters(true)}
            />
          </div>

          <MatchList
            matches={filteredMatches}
            diff={diff}
            isLoading={isLoading}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />
        </main>
      </div>

      {showMobileFilters && (
        <div
          className="modal-overlay"
          onClick={() => setShowMobileFilters(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <Filters
              filters={filters}
              onFilterChange={setFilters}
              sortBy={sortBy}
              onSortChange={setSortBy}
              options={filterOptions}
              matchCount={filteredMatches.length}
              totalCount={displayMatches.length}
              favoriteCount={favorites.size}
              onClose={() => setShowMobileFilters(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
