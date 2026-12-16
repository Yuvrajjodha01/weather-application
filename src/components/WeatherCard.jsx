import {
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  Droplets,
  Wind,
  Thermometer
} from "lucide-react";

function WeatherCard({ weather, forecast })  {

  if (!weather) {
    return null;
  }

  const temperature = Math.round(weather.main.temp);

  const today = new Date().toISOString().split("T")[0];

  const todayForecast = forecast?.list?.filter((item) =>
    item.dt_txt.startsWith(today)
  ) || [];

  const minTemp = todayForecast.length
    ? Math.round(
        Math.min(...todayForecast.map((item) => item.main.temp_min))
      )
    : Math.round(weather.main.temp_min);

  const maxTemp = todayForecast.length
    ? Math.round(
        Math.max(...todayForecast.map((item) => item.main.temp_max))
      )
    : Math.round(weather.main.temp_max);

  const feelsLike = Math.round(weather.main.feels_like);

  const humidity = weather.main.humidity;

  const windSpeed = weather.wind.speed;

  const description = weather.weather[0].description;

  const iconCode = weather.weather[0].icon;

  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  

  return (
    <div className="weather-card">

      <div className="weather-header">
        <div>
          <h2>{weather.name}</h2>
          <p>{weather.sys.country}</p>
        </div>

            <img
                src={iconUrl}
                alt={description}
                className="weather-icon"
             />
      </div>

      <div className="temperature">
        <h1>{temperature}°C</h1>
        <p>{description}</p>
      </div>

      <div className="min-max-temp">
        <p>Min: {minTemp}°C</p>
        <p>Max: {maxTemp}°C</p>
      </div>

      <div className="weather-details">

        <div className="detail">
          <Thermometer />
          <div>
            <h3>{feelsLike}°C</h3>
            <p>Feels Like</p>
          </div>
        </div>

        <div className="detail">
          <Droplets />
          <div>
            <h3>{humidity}%</h3>
            <p>Humidity</p>
          </div>
        </div>

        <div className="detail">
          <Wind />
          <div>
            <h3>{windSpeed} m/s</h3>
            <p>Wind Speed</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default WeatherCard;