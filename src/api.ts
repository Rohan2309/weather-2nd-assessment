import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
console.log("API KEY:", API_KEY);
export const getWeather = (
  city: string,
  unit: "metric" | "imperial"
) => {
  return axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        q: city,
        appid: API_KEY,
        units: unit,
      },
    }
  );
};