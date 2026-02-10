export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <span className="search-icon" aria-hidden="true">
        
      </span>

      <input
        className="input"
        type="text"
        placeholder="Search for a country…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search for a country"
      />
    </div>
  );
}
