import { formatTemp, toFixedOrDash } from "../utils/formatters";

export default function WeatherDisplay({ weather }) {
  const countryCode = weather?.sys?.country?.toLowerCase?.();
  const flagUrl = countryCode
    ? `https://flagcdn.com/144x108/${countryCode}.png`
    : "";

  const iconCode = weather?.weather?.[0]?.icon;
  const iconUrl = iconCode
    ? `https://openweathermap.org/img/w/${iconCode}.png`
    : "";

  return (
    <section className="userInfoContainer subContainer active">
      <div className="name">
        <p>{weather?.name}</p>
        {flagUrl && <img src={flagUrl} alt="Country flag" loading="lazy" />}
      </div>

      <p data-weatherDesc>{weather?.weather?.[0]?.description}</p>

      {iconUrl && <img src={iconUrl} alt="Weather icon" />}

      <p data-temp>{formatTemp(weather?.main?.temp)}</p>

      <div className="parameterContainer">
        <div className="parameter">
          <img src="/Images/wind.png" alt="" />
          <p>Windspeed</p>
          <p className="parameterValue">
            {toFixedOrDash(weather?.wind?.speed, 1)} m/s
          </p>
        </div>
        <div className="parameter">
          <img src="/Images/humidity.png" alt="" />
          <p>Humidity</p>
          <p className="parameterValue">
            {toFixedOrDash(weather?.main?.humidity, 0)} %
          </p>
        </div>
        <div className="parameter">
          <img src="/Images/cloud.png" alt="" />
          <p>Clouds</p>
          <p className="parameterValue">
            {toFixedOrDash(weather?.clouds?.all, 0)} %
          </p>
        </div>
      </div>
    </section>
  );
}