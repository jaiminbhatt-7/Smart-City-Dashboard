import WeatherCard from './WeatherCard';
import CurrencyCard from './CurrencyCard';
import CitizenCard from './CitizenCard';
import FactCard from './FactCard';

export default function Dashboard() {
  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-title">Smart City Portal</h1>
        <p className="page-subtitle">Real-time insights and essentials for the modern citizen. AI Dashboard is fetching live statistics to give you the most accurate overview.</p>
      </header>
      
      <main className="grid-layout">
        <WeatherCard />
        <CurrencyCard />
        <CitizenCard />
        <FactCard />
      </main>
    </div>
  );
}
