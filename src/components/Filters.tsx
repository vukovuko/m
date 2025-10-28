import type { FilterState, SortOption } from "../types/match";

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  options: {
    leagues: string[];
    sports: string[];
    statuses: string[];
  };
  matchCount: number;
  totalCount: number;
  favoriteCount: number;
  onClose?: () => void;
}

export function Filters({
  filters,
  onFilterChange,
  sortBy,
  onSortChange,
  options,
  matchCount,
  totalCount,
  favoriteCount,
  onClose,
}: FiltersProps) {
  const toggleLeague = (league: string) => {
    const selected = filters.selectedLeagues.includes(league)
      ? filters.selectedLeagues.filter((l) => l !== league)
      : [...filters.selectedLeagues, league];
    onFilterChange({ ...filters, selectedLeagues: selected });
  };

  const toggleSport = (sport: string) => {
    const selected = filters.selectedSports.includes(sport)
      ? filters.selectedSports.filter((s) => s !== sport)
      : [...filters.selectedSports, sport];
    onFilterChange({ ...filters, selectedSports: selected });
  };

  const toggleStatus = (status: string) => {
    const selected = filters.selectedStatuses.includes(status)
      ? filters.selectedStatuses.filter((s) => s !== status)
      : [...filters.selectedStatuses, status];
    onFilterChange({ ...filters, selectedStatuses: selected });
  };

  const clearAll = () => {
    onFilterChange({
      selectedLeagues: [],
      selectedSports: [],
      selectedStatuses: [],
      searchQuery: "",
      showFavoritesOnly: false,
    });
  };

  const activeFilterCount =
    filters.selectedLeagues.length +
    filters.selectedSports.length +
    filters.selectedStatuses.length +
    (filters.searchQuery ? 1 : 0) +
    (filters.showFavoritesOnly ? 1 : 0);

  const statusLabels: Record<string, string> = {
    live: "UŽIVO",
    upcoming: "NAJAVA",
    finished: "ZAVRŠENO",
  };

  const sportLabels: Record<string, string> = {
    football: "Fudbal",
    basketball: "Košarka",
    tennis: "Tenis",
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="text-lg font-semibold text-primary">Filteri</h2>
        {onClose && (
          <button onClick={onClose} className="text-muted hover:text-primary">
            ✕
          </button>
        )}
      </div>

      <div className="filter-section">
        <label className="filter-label">Pretraga</label>
        <input
          type="text"
          value={filters.searchQuery}
          onChange={(e) =>
            onFilterChange({ ...filters, searchQuery: e.target.value })
          }
          placeholder="Naziv tima..."
          className="filter-input"
        />
      </div>

      <div className="filter-section">
        <label className="filter-label">Liga</label>
        <div className="filter-options">
          {options.leagues.map((league) => (
            <label key={league} className="filter-checkbox-label">
              <input
                type="checkbox"
                checked={filters.selectedLeagues.includes(league)}
                onChange={() => toggleLeague(league)}
                className="filter-checkbox"
              />
              <span className="text-sm text-secondary">{league}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label className="filter-label">Sport</label>
        <div className="filter-options">
          {options.sports.map((sport) => (
            <label key={sport} className="filter-checkbox-label">
              <input
                type="checkbox"
                checked={filters.selectedSports.includes(sport)}
                onChange={() => toggleSport(sport)}
                className="filter-checkbox"
              />
              <span className="text-sm text-secondary">
                {sportLabels[sport] || sport}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label className="filter-label">Status</label>
        <div className="filter-options">
          {options.statuses.map((status) => (
            <label key={status} className="filter-checkbox-label">
              <input
                type="checkbox"
                checked={filters.selectedStatuses.includes(status)}
                onChange={() => toggleStatus(status)}
                className="filter-checkbox"
              />
              <span className="text-sm text-secondary">
                {statusLabels[status] || status}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label className="filter-label">Sortiranje</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="filter-select"
        >
          <option value="time-asc">Vreme (najranije prvo)</option>
          <option value="time-desc">Vreme (najkasnije prvo)</option>
          <option value="league">Liga (A-Z)</option>
          <option value="score">Rezultat (najviši)</option>
        </select>
      </div>

      <div className="filter-section">
        <label className="filter-checkbox-label">
          <input
            type="checkbox"
            checked={filters.showFavoritesOnly}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                showFavoritesOnly: e.target.checked,
              })
            }
            className="filter-checkbox"
          />
          <span className="text-sm text-secondary">
            Samo favoriti {favoriteCount > 0 && `(${favoriteCount})`}
          </span>
        </label>
      </div>

      <div className="filter-section border-t border-gray-700 pt-3">
        <div className="text-sm text-muted">
          Prikazuje {matchCount} od {totalCount}
        </div>
        {activeFilterCount > 0 && (
          <button onClick={clearAll} className="btn-clear mt-2">
            Obriši sve ({activeFilterCount})
          </button>
        )}
      </div>
    </div>
  );
}
