import { useState, useMemo } from "react";
import { getErrorMessage } from "../utils/formatters";

const TABS = /** @type {const} */ ({
  USER: "user",
  SEARCH: "search",
});

export function useWeather() {
  const apiKey = useMemo(
    () => import.meta.env.VITE_OPENWEATHER_API_KEY,
    [],
  );

  const [tab, setTab] = useState(TABS.USER);
  const [coords, setCoords] = useState(() => {
    try {
      const raw = sessionStorage.getItem("userCoordinates");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [status, setStatus] = useState(
    coords ? "idle" : "needs_permission",
  );
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);

  async function fetchByUrl(url) {
    if (!apiKey) {
      throw new Error(
        "Missing API key. Set VITE_OPENWEATHER_API_KEY in react-weather/.env",
      );
    }

    const res = await fetch(url);
    const data = await res.json();
    if (!data?.sys) throw data;
    return data;
  }

  async function loadByCoords(nextCoords) {
    setStatus("loading");
    setError("");
    setWeather(null);
    try {
      const { lat, lon } = nextCoords;
      const data = await fetchByUrl(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`,
      );
      setWeather(data);
      setStatus("ready");
    } catch (e) {
      setError(getErrorMessage(e));
      setStatus("error");
    }
  }

  async function loadByCity(city) {
    setStatus("loading");
    setError("");
    setWeather(null);
    try {
      const data = await fetchByUrl(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`,
      );
      setWeather(data);
      setStatus("ready");
    } catch (e) {
      setError(getErrorMessage(e));
      setStatus("error");
    }
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported in this browser.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        };
        sessionStorage.setItem("userCoordinates", JSON.stringify(next));
        setCoords(next);
        loadByCoords(next);
      },
      () => {
        setError("Location permission denied. You can use Search Weather instead.");
        setStatus("error");
      },
      { enableHighAccuracy: false, timeout: 10000 },
    );
  }

  return {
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
  };
}