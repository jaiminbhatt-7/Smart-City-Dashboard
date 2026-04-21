import { useState, useEffect } from 'react';
import { RefreshCw, Wind, Sun, Cloud, CloudRain, CloudLightning } from 'lucide-react';
import { fetchWeather } from '../services/api';

function getWeatherDetails(code) {
  if (code === 0) return { title: 'Clear window', icon: <Sun size={64} className="text-yellow-400" /> };
  if (code >= 1 && code <= 3) return { title: 'Partly Cloudy', icon: <Cloud size={64} /> };
  if (code >= 45 && code <= 48) return { title: 'Fog', icon: <Cloud size={64} /> };
  if (code >= 51 && code <= 67) return { title: 'Rain', icon: <CloudRain size={64} /> };
  if (code >= 71 && code <= 77) return { title: 'Snow', icon: <CloudRain size={64} /> };
  if (code >= 95) return { title: 'Thunderstorm', icon: <CloudLightning size={64} /> };
  return { title: 'Unknown', icon: <Cloud size={64} /> };
}

export default function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchWeather();
      setWeather(res.current_weather);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title">Live Weather</div>
        <button onClick={loadData} disabled={loading} className="btn-icon" aria-label="Refresh">
          <RefreshCw size={18} className={loading ? 'spin' : ''} />
        </button>
      </div>

      {loading && !weather ? (
        <div>
          <div className="skeleton skeleton-big"></div>
          <div className="skeleton skeleton-text short"></div>
        </div>
      ) : error ? (
        <div className="error-state">{error}</div>
      ) : weather ? (
        <div>
          <div className="weather-main">
            <div className="temperature">{weather.temperature}°C</div>
            <div className="weather-desc">{getWeatherDetails(weather.weathercode).title}</div>
          </div>
          <div className="weather-footer">
            <div className="weather-stat">
              <Wind size={18} /> {weather.windspeed} km/h
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
