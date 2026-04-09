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
        <h1 className="title">Weather App</h1>
        <nav className="tabContainer" aria-label="Weather tabs">
          <button
            type="button"
            className={`tab ${tab === TABS.USER ? "currentTab" : ""}`}
            onClick={() => setTab(TABS.USER)}
          >
            Your Weather
          </button>
          <button
            type="button"
            className={`tab ${tab === TABS.SEARCH ? "currentTab" : ""}`}
            onClick={() => setTab(TABS.SEARCH)}
          >
            Search Weather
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
