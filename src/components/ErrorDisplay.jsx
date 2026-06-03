export default function ErrorDisplay({ error, onRetry, isLoading, tab, coords }) {
  return (
    <section className="errorContainer subContainer" aria-label="Error message">
      <div className="errorIconWrapper">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <p className="errorTitle">Something went wrong</p>
      <p className="errorMessage">{error}</p>
      {tab === "user" && coords && (
        <button
          className="btn"
          id="error-retry-btn"
          onClick={onRetry}
          disabled={isLoading}
        >
          Try Again
        </button>
      )}
    </section>
  );
}