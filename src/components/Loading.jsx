export default function Loading() {
  return (
    <section
      className="subContainer loadingContainer"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="spinner" role="status" />
      <p className="loadingText">Fetching weather data...</p>
    </section>
  );
}