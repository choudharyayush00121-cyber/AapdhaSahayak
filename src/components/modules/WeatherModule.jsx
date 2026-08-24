import React, { useState } from 'react';
import WeatherRadar from '../WeatherRadar';

export default function WeatherModule() {
  const [searchLoc, setSearchLoc] = useState('');
  const [weatherData, setWeatherData] = useState({
    city: 'Dharamshala, Himachal Pradesh',
    temp: '18°C',
    condition: 'Heavy Rainfall & Thunderstorm',
    highLow: 'High: 21°C | Low: 14°C',
    humidity: '88%',
    wind: '24 km/h (SW)',
    aqi: '28 (Good)',
    visibility: '3.2 km',
    uvIndex: '2 (Low)',
    advisory: 'Flash Flood Caution in Riparian Zones & Seasonal Rivulets'
  });

  const forecast = [
    { day: 'Today', icon: '⛈️', temp: '18°C / 14°C', desc: 'Heavy Rain' },
    { day: 'Mon', icon: '🌧️', temp: '20°C / 15°C', desc: 'Moderate Rain' },
    { day: 'Tue', icon: '🌦️', temp: '22°C / 16°C', desc: 'Scattered Showers' },
    { day: 'Wed', icon: '⛅', temp: '24°C / 17°C', desc: 'Partly Cloudy' },
    { day: 'Thu', icon: '☀️', temp: '26°C / 18°C', desc: 'Clear Skies' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchLoc.trim()) return;
    setWeatherData({
      city: searchLoc,
      temp: `${Math.floor(14 + Math.random() * 14)}°C`,
      condition: ['Heavy Rain Watch', 'Severe Thunderstorm', 'High Winds Alert', 'Overcast'][Math.floor(Math.random() * 4)],
      highLow: `High: ${Math.floor(22 + Math.random() * 5)}°C | Low: ${Math.floor(12 + Math.random() * 4)}°C`,
      humidity: `${Math.floor(65 + Math.random() * 30)}%`,
      wind: `${Math.floor(15 + Math.random() * 25)} km/h`,
      aqi: `${Math.floor(20 + Math.random() * 35)} (Good)`,
      visibility: `${(2 + Math.random() * 5).toFixed(1)} km`,
      uvIndex: `${Math.floor(1 + Math.random() * 4)} (Moderate)`,
      advisory: 'Monitor state weather bulletins & avoid mountain slope travel.'
    });
    setSearchLoc('');
  };

  return (
    <div className="module-container">
      <div className="section-header">
        <div>
          <h2>🌤️ Weather & Meteorological Center</h2>
          <p className="subtitle">Real-time weather metrics, Doppler radar sweep & 5-day mountain forecast</p>
        </div>
        <form onSubmit={handleSearch} className="weather-search">
          <input
            type="text"
            placeholder="Search city/region..."
            value={searchLoc}
            onChange={(e) => setSearchLoc(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm">Search</button>
        </form>
      </div>

      {/* Main Weather Card */}
      <div className="weather-banner glass-panel">
        <div className="weather-main">
          <h3>📍 {weatherData.city}</h3>
          <div className="weather-status">
            <div className="weather-temp-badge">{weatherData.temp}</div>
            <div>
              <div className="weather-condition">⛈️ {weatherData.condition}</div>
              <div className="weather-subtext">{weatherData.highLow}</div>
              <div className="weather-advisory">⚠️ {weatherData.advisory}</div>
            </div>
          </div>
        </div>

        <div className="weather-metrics-grid">
          <div className="metric-card">
            <span className="metric-label">Humidity</span>
            <span className="metric-val">💧 {weatherData.humidity}</span>
          </div>
          <div className="metric-card">
            <span className="metric-label">Wind Speed</span>
            <span className="metric-val">💨 {weatherData.wind}</span>
          </div>
          <div className="metric-card">
            <span className="metric-label">Air Quality (AQI)</span>
            <span className="metric-val text-success">🍃 {weatherData.aqi}</span>
          </div>
          <div className="metric-card">
            <span className="metric-label">Visibility</span>
            <span className="metric-val">👁️ {weatherData.visibility}</span>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast Grid */}
      <div className="forecast-section">
        <h4>🗓️ 5-Day Extended Weather Forecast</h4>
        <div className="forecast-grid">
          {forecast.map((f, i) => (
            <div key={i} className="forecast-card glass-panel">
              <span className="f-day">{f.day}</span>
              <span className="f-icon">{f.icon}</span>
              <span className="f-temp">{f.temp}</span>
              <span className="f-desc">{f.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Radar Sweep Component */}
      <WeatherRadar />
    </div>
  );
}
