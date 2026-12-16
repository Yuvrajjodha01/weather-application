
function Forecast({ forecast }) {
  if (!forecast || !forecast.list) return null;

  // Group forecast entries by date
  const dailyForecast = {};

  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];

    if (!dailyForecast[date]) {
      dailyForecast[date] = item;
    }

    // Prefer the reading closest to 12 PM
    const hour = new Date(item.dt * 1000).getHours();
    const existingHour = new Date(
      dailyForecast[date].dt * 1000
    ).getHours();

    if (
      Math.abs(hour - 12) <
      Math.abs(existingHour - 12)
    ) {
      dailyForecast[date] = item;
    }
  });

  const days = Object.values(dailyForecast).slice(0, 5);

  return (
    <section className="forecast-section">
      <h2>5-Day Forecast</h2>

      <div className="forecast-container">
        {days.map((day) => {
          const date = new Date(day.dt * 1000);

          const dayName = date.toLocaleDateString("en-IN", {
            weekday: "short",
          });

          const iconCode = day.weather[0].icon;

          return (
            <div className="forecast-card" key={day.dt}>
              <h3>{dayName}</h3>

              <img
                src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
                alt={day.weather[0].description}
              />

              <h2>{Math.round(day.main.temp)}°C</h2>

              <p>{day.weather[0].description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Forecast;
