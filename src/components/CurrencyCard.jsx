import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { fetchCurrencyRates } from '../services/api';

export default function CurrencyCard() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      // The API function now computes and stores the data internally inside window.dashboardData
      await fetchCurrencyRates();
      // Read the computed data straight from the global var to render the UI
      setRates(window.dashboardData.currency);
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
        <div className="card-title">INR Exchange Rates</div>
        <button onClick={loadData} disabled={loading} className="btn-icon" aria-label="Refresh">
          <RefreshCw size={18} className={loading ? 'spin' : ''} />
        </button>
      </div>

      {loading && !rates ? (
        <div>
          <div className="skeleton skeleton-text"></div>
          <div className="skeleton skeleton-text"></div>
          <div className="skeleton skeleton-text"></div>
        </div>
      ) : error ? (
        <div className="error-state">{error}</div>
      ) : rates ? (
        <div className="currency-list">
          <div className="currency-item">
            <span className="currency-code">🇺🇸 USD</span>
            <span className="currency-value">{rates.USD}</span>
          </div>
          <div className="currency-item">
            <span className="currency-code">🇪🇺 EUR</span>
            <span className="currency-value">{rates.EUR}</span>
          </div>
          <div className="currency-item">
            <span className="currency-code">🇬🇧 GBP</span>
            <span className="currency-value">{rates.GBP}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
