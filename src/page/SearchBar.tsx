import {SearchBarProps} from "@/interface/SearchBarProps";
import "./SearchBar.css";


export default function SearchBar({
                                      value,
                                      onChange
                                  }: SearchBarProps) {

    return (
        <div className="search-container">

            <span className="search-icon">⌕</span>

            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search a Pokémon..."
            />

            {value && (
                <button
                    className="clear-search"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                >
                    ×
                </button>
            )}

        </div>
    );
}
