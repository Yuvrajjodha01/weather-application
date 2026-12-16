import { Sun, Moon } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { useState, useCallback, useEffect } from "react";



import Navbar from "./components/Navbar";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import Forecast from "./components/Forecast";

import { getWeather, getForecast } from "./services/weatherService";

function App() {

    // Store weather information
  const [weather, setWeather] = useState(null);

  // Store loading status
  const [loading, setLoading] = useState(false);

  // Store error messages
  const [error, setError] = useState("");


  const [forecast, setForecast] = useState(null);

  const [selectedCity, setSelectedCity] = useState("Jaipur");

  const [recentCities, setRecentCities] = useState(() => {
  const savedCities = localStorage.getItem("recentCities");

    return savedCities ? JSON.parse(savedCities) : [];
    });

  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("darkMode") === "true";
}); 

  // Function to search weather
  const handleSearch = useCallback(async (city) => {
  try {
    setSelectedCity(city);
    setLoading(true);
    setError("");

    const weatherData = await getWeather(city);
    const forecastData = await getForecast(city);

    setRecentCities((previousCities) => {
  const updatedCities = [
    city,
    ...previousCities.filter(
      (previousCity) =>
        previousCity.toLowerCase() !== city.toLowerCase()
    ),
  ];

    return updatedCities.slice(0, 5);
    });

        setWeather(weatherData);
        setForecast(forecastData);

    } catch (err) {
        setWeather(null);
        setForecast(null);

        if (err instanceof TypeError) {
            setError("Unable to connect. Please check your internet connection.");
        } else {
            setError(err.message);
        }
        }
     finally {
        setLoading(false);
    }
    }, []);

     // Load Jaipur weather when application opens
    useEffect(() => {
        handleSearch("Jaipur");
    }, [handleSearch]);

    useEffect(() => {
    localStorage.setItem(
        "recentCities",
        JSON.stringify(recentCities)
    );
    }, [recentCities]);

    useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    }, [darkMode]);


    const today = new Date();

    const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    });


  return (
   <div className={`app ${darkMode ? "dark-mode" : "light-mode"}`}>

      <Navbar />

      <main className="main-content">

        <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            {darkMode ? "Light Mode" : "Dark Mode"}
            </button>

        <h1>Weather Application</h1>

        <p>Check the weather of your city.</p>

        <p className="current-date">{formattedDate}</p>

        <SearchBar onSearch={handleSearch} />

        {recentCities.length > 0 && (
            <div className="recent-cities">
                <p>Recently searched:</p>

                <div className="recent-city-list">
                {recentCities.map((city) => (
                    <button
                    key={city}
                    onClick={() => handleSearch(city)}
                    >
                    {city}
                    </button>
                ))}
                </div>
            </div>
            )}

       {loading && <p className="status-message">Loading weather...</p>}

       {!loading && forecast && <Forecast forecast={forecast} />}

       {weather && (
            <button
                className="refresh-button"
                onClick={() => handleSearch(selectedCity)}
                disabled={loading}
            >
                <RefreshCw size={18} />
                {loading ? "Refreshing..." : "Refresh Weather"}
            </button>
            )}

        {error && <p className="error-message">{error}</p>}

        {!loading && weather && (
          <WeatherCard weather={weather} forecast={forecast} />
        )}

      </main>

    </div>
  );
}

export default App;