const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";


const handleApiResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("City not found. Please check the spelling.");
    }

    if (response.status === 401) {
      throw new Error("Weather service authentication failed.");
    }

    if (response.status === 429) {
      throw new Error("Too many requests. Please try again later.");
    }

    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};


export const getWeather = async (city) => {
  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  return handleApiResponse(response);
};

export const getForecast = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  return handleApiResponse(response);
};