import { useState, useEffect } from 'react';
import { RefreshCw, MapPin, Mail } from 'lucide-react';
import { fetchCitizenProfile } from '../services/api';

export default function CitizenCard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      await fetchCitizenProfile();
      setData(window.dashboardData.citizen);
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
        <div className="card-title">Featured Citizen</div>
        <button onClick={loadData} disabled={loading} className="btn-icon" aria-label="Refresh">
          <RefreshCw size={18} className={loading ? 'spin' : ''} />
        </button>
      </div>

      {loading && !data ? (
        <div>
          <div className="skeleton skeleton-avatar"></div>
          <div className="skeleton skeleton-text"></div>
          <div className="skeleton skeleton-text short"></div>
        </div>
      ) : error ? (
        <div className="error-state">{error}</div>
      ) : data ? (
        <div className="profile-info">
          <div className="avatar-frame">
            <img src={data.picture.large} alt={`${data.name.first} ${data.name.last}`} />
          </div>
          <h3>{data.name.first} {data.name.last}</h3>
          <p><Mail size={16} /> {data.email}</p>
          <p><MapPin size={16} /> {data.location.city}, {data.location.country}</p>
        </div>
      ) : null}
    </div>
  );
}
