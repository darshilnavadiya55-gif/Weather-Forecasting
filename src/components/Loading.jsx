export default function Loading() {
  return (
    <section
      className="subContainer loadingContainer active"
      aria-live="polite"
      aria-busy="true"
    >
      <img
        src="/Images/loading.gif"
        width="150"
        height="150"
        alt="Loading"
      />
      <p>Loading</p>
    </section>
  );
}