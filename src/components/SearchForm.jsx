import { useState } from "react";

export default function SearchForm({ onSubmit, isLoading }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const city = query.trim();
    if (!city) return;
    onSubmit(city);
    setQuery("");
  }

  return (
    <form className="formContainer" onSubmit={handleSubmit}>
      <div className="searchInputWrapper">
        <input
          type="text"
          id="search-city-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          aria-label="City name"
          autoComplete="off"
        />
        <svg
          className="searchIcon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>
      <button
        className="btn iconBtn"
        id="search-submit-btn"
        type="submit"
        disabled={isLoading}
        aria-disabled={isLoading}
        aria-label="Search"
        title="Search"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </form>
  );
}