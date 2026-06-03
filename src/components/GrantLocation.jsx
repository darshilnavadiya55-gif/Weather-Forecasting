export default function GrantLocation({ onGrant, isLoading }) {
  return (
    <section className="grantLocationContainer subContainer" aria-label="Location access">
      <div className="grantIconWrapper">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </div>
      <p className="grantTitle">Grant Location Access</p>
      <p className="grantSubtitle">
        Allow access to your location to get personalized weather information for your area
      </p>
      <button
        className="btn"
        id="grant-location-btn"
        onClick={onGrant}
        disabled={isLoading}
      >
        Grant Access
      </button>
    </section>
  );
}