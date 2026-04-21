const WEATHER_API = "https://api.open-meteo.com/v1/forecast?latitude=18.5&longitude=73.875&current_weather=true";
const CURRENCY_API = "https://open.er-api.com/v6/latest/USD";
const CITIZEN_API = "https://randomuser.me/api/";
const FACT_API = "https://uselessfacts.jsph.pl/api/v2/facts/random?language=en";

// Global JS variable to store all API responses so the chatbot can access it later
window.dashboardData = {
  weather: null,
  currency: null,
  citizen: null,
  fact: null
};

// Weather fetch function
export async function fetchWeather() {
  try {
    const response = await fetch(WEATHER_API);
    if (!response.ok) throw new Error("Failed to fetch");
    const data = await response.json();
    window.dashboardData.weather = data.current_weather;
    return data;
  } catch (err) {
    console.warn("Weather API failed, using fallback.", err);
    const fallback = { current_weather: { temperature: 28, windspeed: 12, weathercode: 1 } };
    window.dashboardData.weather = fallback.current_weather;
    return fallback;
  }
}

// Currency fetch function
export async function fetchCurrencyRates() {
  try {
    const response = await fetch(CURRENCY_API);
    if (!response.ok) throw new Error("Failed to fetch");
    const data = await response.json();
    const inrRate = data.rates.INR || 83;
    const displayRates = {
      USD: (1 / inrRate).toFixed(4),
      EUR: (data.rates.EUR / inrRate).toFixed(4),
      GBP: (data.rates.GBP / inrRate).toFixed(4)
    };
    window.dashboardData.currency = displayRates;
    return data;
  } catch (err) {
    console.warn("Currency API failed, using fallback.", err);
    const displayRates = { USD: "0.0120", EUR: "0.0110", GBP: "0.0095" };
    window.dashboardData.currency = displayRates;
    return { rates: { INR: 83, EUR: 0.9, GBP: 0.78 } };
  }
}

// Citizen fetch function
export async function fetchCitizenProfile() {
  try {
    const response = await fetch(CITIZEN_API);
    if (!response.ok) throw new Error("Failed to fetch");
    const data = await response.json();
    window.dashboardData.citizen = data.results[0];
    return data;
  } catch (err) {
    console.warn("Citizen API failed, using fallback.", err);
    const fallback = { results: [{ name: { first: "John", last: "Doe" }, email: "john@example.com", picture: { thumbnail: "" }, location: { city: "New York", country: "USA" } }] };
    window.dashboardData.citizen = fallback.results[0];
    return fallback;
  }
}

// Fact fetch function
export async function fetchCityFact() {
  try {
    const response = await fetch(FACT_API);
    if (!response.ok) throw new Error("Failed to fetch");
    const data = await response.json();
    window.dashboardData.fact = data;
    return data;
  } catch (err) {
    console.warn("Fact API failed, using fallback.", err);
    const fallback = { text: "The first city to reach a population of one million was Rome in 133 B.C." };
    window.dashboardData.fact = fallback;
    return fallback;
  }
}
