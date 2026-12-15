import type { SortMode } from "../types";
import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (query: string) => void;
  sort: SortMode;
  onSortChange: (sort: SortMode) => void;
}

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: "recent", label: "Récents" },
  { value: "popular", label: "Populaires" },
];

// Composant sans état : recherche et tri vivent dans App, qui calcule la liste affichée.
export function FeedToolbar({ query, onQueryChange, sort, onSortChange }: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <label htmlFor="feed-search" className="sr-only">
        Rechercher dans le fil
      </label>
      <input
        id="feed-search"
        type="search"
        className="feed-toolbar__search"
        placeholder="Rechercher…"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <div className="segmented" role="group" aria-label="Trier le fil">
        {SORT_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className="segmented__btn"
            aria-pressed={sort === option.value}
            onClick={() => onSortChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
