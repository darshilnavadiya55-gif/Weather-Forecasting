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
    <form className="formContainer active" onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for city..."
        aria-label="City name"
        autoComplete="off"
      />
      <button
        className="btn iconBtn"
        type="submit"
        disabled={isLoading}
        aria-disabled={isLoading}
        aria-label="Search"
        title="Search"
      >
        <img
          src="/Images/search.png"
          width="20"
          height="20"
          loading="lazy"
          alt=""
        />
      </button>
    </form>
  );
}