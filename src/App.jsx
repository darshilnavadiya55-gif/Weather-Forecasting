import { useEffect } from "react";
import "./App.css";
import { useWeather } from "./hooks/useWeather";
import SearchForm from "./components/SearchForm";
import WeatherDisplay from "./components/WeatherDisplay";
import GrantLocation from "./components/GrantLocation";
import Loading from "./components/Loading";
import ErrorDisplay from "./components/ErrorDisplay";

export default function App() {
  const {
    tab,
    setTab,
    coords,
    status,
    error,
    weather,
    loadByCoords,
    loadByCity,
    requestLocation,
    TABS,
  } = useWeather();

  useEffect(() => {
    if (tab !== TABS.USER) return;
    if (!coords) {
      return;
    }
    loadByCoords(coords);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const isLoading = status === "loading";
  const showGrant = tab === TABS.USER && status === "needs_permission";
  const showLoading = status === "loading";
  const showError = status === "error";
  const showWeather = status === "ready" && weather;

  return (
    <div className="wrapper">
      <header className="header">
        <div className="titleArea">
          <span className="titleIcon" aria-hidden="true">⛅</span>
          <h1 className="title">
            SkyCast
            <span className="titleSub">Weather Forecasting</span>
          </h1>
        </div>
        <nav className="tabContainer" aria-label="Weather tabs">
          <button
            type="button"
            id="tab-user-weather"
            className={`tab ${tab === TABS.USER ? "currentTab" : ""}`}
            onClick={() => setTab(TABS.USER)}
          >
            <span className="tabIcon" aria-hidden="true">📍</span>
            Your Weather
          </button>
          <button
            type="button"
            id="tab-search-weather"
            className={`tab ${tab === TABS.SEARCH ? "currentTab" : ""}`}
            onClick={() => setTab(TABS.SEARCH)}
          >
            <span className="tabIcon" aria-hidden="true">🔍</span>
            Search City
          </button>
        </nav>
      </header>

      <main className="container">
        {tab === TABS.SEARCH && (
          <SearchForm onSubmit={loadByCity} isLoading={isLoading} />
        )}

        {showGrant && (
          <GrantLocation onGrant={requestLocation} isLoading={isLoading} />
        )}

        {showLoading && <Loading />}

        {showWeather && <WeatherDisplay weather={weather} />}

        {showError && (
          <ErrorDisplay
            error={error}
            onRetry={() => loadByCoords(coords)}
            isLoading={isLoading}
            tab={tab}
            coords={coords}
          />
        )}
      </main>
    </div>
  );
}
