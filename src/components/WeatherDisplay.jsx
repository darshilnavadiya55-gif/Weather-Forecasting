import { formatTemp, toFixedOrDash } from "../utils/formatters";

export default function WeatherDisplay({ weather }) {
  const countryCode = weather?.sys?.country?.toLowerCase?.();
  const flagUrl = countryCode
    ? `https://flagcdn.com/144x108/${countryCode}.png`
    : "";

  const iconCode = weather?.weather?.[0]?.icon;
  const iconUrl = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : "";

  return (
    <section className="userInfoContainer subContainer" aria-label="Weather information">
      <div className="weatherCard">
        <div className="name">
          <p className="cityName">{weather?.name}</p>
          {flagUrl && <img src={flagUrl} alt={`${weather?.sys?.country} flag`} loading="lazy" />}
        </div>

        <p className="weatherDesc">{weather?.weather?.[0]?.description}</p>

        {iconUrl && (
          <div className="weatherIconWrapper">
            <img src={iconUrl} alt="Weather icon" />
          </div>
        )}

        <p className="tempDisplay">{formatTemp(weather?.main?.temp)}</p>
      </div>

      <div className="parameterContainer">
        <div className="parameter">
          <div className="paramIconWrapper wind">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2" />
              <path d="M12.59 19.41A2 2 0 1 0 14 16H2" />
              <path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2" />
            </svg>
          </div>
          <p className="paramLabel">Wind Speed</p>
          <p className="parameterValue">
            {toFixedOrDash(weather?.wind?.speed, 1)} m/s
          </p>
        </div>
        <div className="parameter">
          <div className="paramIconWrapper humidity">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
          </div>
          <p className="paramLabel">Humidity</p>
          <p className="parameterValue">
            {toFixedOrDash(weather?.main?.humidity, 0)}%
          </p>
        </div>
        <div className="parameter">
          <div className="paramIconWrapper clouds">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
            </svg>
          </div>
          <p className="paramLabel">Clouds</p>
          <p className="parameterValue">
            {toFixedOrDash(weather?.clouds?.all, 0)}%
          </p>
        </div>
      </div>
    </section>
  );
}