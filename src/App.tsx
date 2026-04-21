import { useState } from "react";
import { getWeather } from "./api";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";

import { WeatherData } from "./types";

export default function App() {
  const [city, setCity] = useState("Kolkata");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await getWeather(city, unit);
      setData(res.data);
    } catch {
      setError("City not found.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-950 flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-3xl p-6 bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-3xl font-bold text-white">
            Weather App
          </h1>

          <button
            onClick={() =>
              setUnit(
                unit === "metric"
                  ? "imperial"
                  : "metric"
              )
            }
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
          >
            {unit === "metric" ? "°F" : "°C"}
          </button>
        </div>

        {/* Search */}
        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={fetchWeather}
        />

        {/* Loader */}
        {loading && <Loader />}

        {/* Error */}
        {error && !loading && (
          <p className="mt-4 text-red-300">
            {error}
          </p>
        )}

        {/* Weather Card */}
        {data && !loading && (
          <WeatherCard
            data={data}
            unit={unit}
          />
        )}
      </div>
    </div>
  );
}