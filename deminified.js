// Deminified version of the Weather App from the bundled JavaScript

import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { jsx, jsxs } from 'react/jsx-runtime';

const TABS = { USER: 'user', SEARCH: 'search' };

function formatTemp(temp) {
  return typeof temp !== 'number' || Number.isNaN(temp) ? '—' : `${temp.toFixed(1)} °C`;
}

function formatNumber(num, decimals = 0) {
  let n = Number(num);
  return Number.isNaN(n) ? '—' : n.toFixed(decimals);
}

function getErrorMessage(error) {
  return error?.message || error?.error || (typeof error === 'string' ? error : null) || 'Something went wrong. Please try again.';
}

function WeatherApp() {
  const apiKey = useMemo(() => '5e20fec7a29832e609260d61759248d4', []);

  const [tab, setTab] = useState(TABS.USER);
  const [searchQuery, setSearchQuery] = useState('');
  const [coords, setCoords] = useState(() => {
    try {
      const stored = sessionStorage.getItem('userCoordinates');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [status, setStatus] = useState(coords ? 'idle' : 'needs_permission');
  const [error, setError] = useState('');
  const [weather, setWeather] = useState(null);

  async function fetchWeather(url) {
    if (!apiKey) throw new Error('Missing API key. Set VITE_OPENWEATHER_API_KEY in react-weather/.env');
    const response = await fetch(url);
    const data = await response.json();
    if (!data?.sys) throw data;
    return data;
  }

  async function loadByCoords(coords) {
    setStatus('loading');
    setError('');
    setWeather(null);
    try {
      const { lat, lon } = coords;
      setWeather(await fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`));
      setStatus('ready');
    } catch (e) {
      setError(getErrorMessage(e));
      setStatus('error');
    }
  }

  async function loadByCity(city) {
    setStatus('loading');
    setError('');
    setWeather(null);
    try {
      setWeather(await fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`));
      setStatus('ready');
    } catch (e) {
      setError(getErrorMessage(e));
      setStatus('error');
    }
  }

  useEffect(() => {
    if (tab === TABS.USER) {
      if (!coords) {
        setStatus('needs_permission');
        return;
      }
      loadByCoords(coords);
    }
  }, [tab]);

  function requestLocation() {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported in this browser.');
      setStatus('error');
      return;
    }
    setStatus('loading');
    setError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoords = { lat: position.coords.latitude, lon: position.coords.longitude };
        sessionStorage.setItem('userCoordinates', JSON.stringify(newCoords));
        setCoords(newCoords);
        loadByCoords(newCoords);
      },
      () => {
        setError('Location permission denied. You can use Search Weather instead.');
        setStatus('error');
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) {
      loadByCity(query);
    }
  }

  const isLoading = status === 'loading';
  const showGrant = tab === TABS.USER && status === 'needs_permission';
  const showLoading = status === 'loading';
  const showError = status === 'error';
  const showWeather = status === 'ready' && weather;

  const countryCode = weather?.sys?.country?.toLowerCase?.();
  const flagUrl = countryCode ? `https://flagcdn.com/144x108/${countryCode}.png` : '';
  const weatherIcon = weather?.weather?.[0]?.icon;
  const iconUrl = weatherIcon ? `https://openweathermap.org/img/w/${weatherIcon}.png` : '';

  return jsxs('div', {
    className: 'wrapper',
    children: [
      jsxs('header', {
        className: 'header',
        children: [
          jsx('h1', { className: 'title', children: 'Weather App' }),
          jsxs('nav', {
            className: 'tabContainer',
            'aria-label': 'Weather tabs',
            children: [
              jsx('button', {
                type: 'button',
                className: `tab ${tab === TABS.USER ? 'currentTab' : ''}`,
                onClick: () => setTab(TABS.USER),
                children: 'Your Weather'
              }),
              jsx('button', {
                type: 'button',
                className: `tab ${tab === TABS.SEARCH ? 'currentTab' : ''}`,
                onClick: () => setTab(TABS.SEARCH),
                children: 'Search Weather'
              })
            ]
          })
        ]
      }),
      jsxs('main', {
        className: 'container',
        children: [
          tab === TABS.SEARCH && jsxs('form', {
            className: 'formContainer active',
            onSubmit: handleSearchSubmit,
            children: [
              jsx('input', {
                type: 'text',
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value),
                placeholder: 'Search for city...',
                'aria-label': 'City name',
                autoComplete: 'off'
              }),
              jsx('button', {
                className: 'btn iconBtn',
                type: 'submit',
                disabled: isLoading,
                'aria-disabled': isLoading,
                'aria-label': 'Search',
                title: 'Search',
                children: jsx('img', { src: '/Images/search.png', width: '20', height: '20', loading: 'lazy', alt: '' })
              })
            ]
          }),
          showGrant && jsxs('section', {
            className: 'grantLocationContainer subContainer active',
            children: [
              jsx('img', { src: '/Images/location.png', width: '80', height: '80', loading: 'lazy', alt: '' }),
              jsx('p', { children: 'Grant Location Access' }),
              jsx('p', { children: 'Allow access to get weather information' }),
              jsx('button', { className: 'btn', onClick: requestLocation, disabled: isLoading, children: 'Grant Access' })
            ]
          }),
          showLoading && jsxs('section', {
            className: 'subContainer loadingContainer active',
            'aria-live': 'polite',
            'aria-busy': 'true',
            children: [
              jsx('img', { src: '/Images/loading.gif', width: '150', height: '150', alt: 'Loading' }),
              jsx('p', { children: 'Loading' })
            ]
          }),
          showWeather && jsxs('section', {
            className: 'userInfoContainer subContainer active',
            children: [
              jsxs('div', {
                className: 'name',
                children: [
                  jsx('p', { children: weather?.name }),
                  flagUrl && jsx('img', { src: flagUrl, alt: 'Country flag', loading: 'lazy' })
                ]
              }),
              jsx('p', { 'data-weatherDesc': true, children: weather?.weather?.[0]?.description }),
              iconUrl && jsx('img', { src: iconUrl, alt: 'Weather icon' }),
              jsx('p', { 'data-temp': true, children: formatTemp(weather?.main?.temp) }),
              jsxs('div', {
                className: 'parameterContainer',
                children: [
                  jsxs('div', {
                    className: 'parameter',
                    children: [
                      jsx('img', { src: '/Images/wind.png', alt: '' }),
                      jsx('p', { children: 'Windspeed' }),
                      jsxs('p', { className: 'parameterValue', children: [formatNumber(weather?.wind?.speed, 1), ' m/s'] })
                    ]
                  }),
                  jsxs('div', {
                    className: 'parameter',
                    children: [
                      jsx('img', { src: '/Images/humidity.png', alt: '' }),
                      jsx('p', { children: 'Humidity' }),
                      jsxs('p', { className: 'parameterValue', children: [formatNumber(weather?.main?.humidity, 0), ' %'] })
                    ]
                  }),
                  jsxs('div', {
                    className: 'parameter',
                    children: [
                      jsx('img', { src: '/Images/cloud.png', alt: '' }),
                      jsx('p', { children: 'Clouds' }),
                      jsxs('p', { className: 'parameterValue', children: [formatNumber(weather?.clouds?.all, 0), ' %'] })
                    ]
                  })
                ]
              })
            ]
          }),
          showError && jsxs('section', {
            className: 'errorContainer subContainer active',
            children: [
              jsx('img', { src: '/Images/not-found.png', alt: '' }),
              jsx('p', { children: error }),
              tab === TABS.USER && coords && jsx('button', {
                className: 'btn',
                onClick: () => loadByCoords(coords),
                disabled: isLoading,
                children: 'Retry Now'
              })
            ]
          })
        ]
      })
    ]
  });
}

createRoot(document.getElementById('root')).render(jsx(React.StrictMode, { children: jsx(WeatherApp, {}) }));