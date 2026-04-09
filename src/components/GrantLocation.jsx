export default function GrantLocation({ onGrant, isLoading }) {
  return (
    <section className="grantLocationContainer subContainer active">
      <img
        src="/Images/location.png"
        width="80"
        height="80"
        loading="lazy"
        alt=""
      />
      <p>Grant Location Access</p>
      <p>Allow access to get weather information</p>
      <button className="btn" onClick={onGrant} disabled={isLoading}>
        Grant Access
      </button>
    </section>
  );
}