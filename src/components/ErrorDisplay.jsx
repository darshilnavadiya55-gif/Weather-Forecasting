export default function ErrorDisplay({ error, onRetry, isLoading, tab, coords }) {
  return (
    <section className="errorContainer subContainer active">
      <img src="/Images/not-found.png" alt="" />
      <p>{error}</p>
      {tab === "user" && coords && (
        <button
          className="btn"
          onClick={onRetry}
          disabled={isLoading}
        >
          Retry Now
        </button>
      )}
    </section>
  );
}