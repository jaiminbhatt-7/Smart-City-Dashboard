import { useState, useEffect } from 'react';
import { RefreshCw, Info } from 'lucide-react';
import { fetchCityFact } from '../services/api';

export default function FactCard() {
  const [fact, setFact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      await fetchCityFact();
      setFact(window.dashboardData.fact);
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
        <div className="card-title">City Fact of the Day</div>
        <button onClick={loadData} disabled={loading} className="btn-icon" aria-label="Refresh">
          <RefreshCw size={18} className={loading ? 'spin' : ''} />
        </button>
      </div>

      {loading && !fact ? (
        <div>
          <div className="skeleton skeleton-big"></div>
          <div className="skeleton skeleton-text short"></div>
        </div>
      ) : error ? (
        <div className="error-state">{error}</div>
      ) : fact ? (
        <div>
          <p className="fact-text">"{fact.text}"</p>
          <div className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px'}}>
            <Info size={14} /> Source: {fact.source}
          </div>
        </div>
      ) : null}
    </div>
  );
}
