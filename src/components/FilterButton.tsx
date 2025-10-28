interface FilterButtonProps {
  activeCount: number;
  onClick: () => void;
}

export function FilterButton({ activeCount, onClick }: FilterButtonProps) {
  return (
    <button onClick={onClick} className="filter-button">
      <span>Filteri</span>
      {activeCount > 0 && <span className="filter-badge">{activeCount}</span>}
    </button>
  );
}
