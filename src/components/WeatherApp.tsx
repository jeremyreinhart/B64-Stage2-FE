import { useEffect, useState } from "react";
import fetchWeather from "../api/weather";
import "../App.css";

function useDebounce<T>(value: T, delay: number) {
  const [debounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounceValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounceValue;
}

export function WeatherApp() {
  const [cityInput, setCityInput] = useState("");
  const [weatherData, setWeatherData] = useState<{
    city: string;
    temperature: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const debounceCity = useDebounce(cityInput, 500);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCityInput(e.target.value);
    if (e.target.value === "") {
      setWeatherData(null);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!debounceCity) return;

    setLoading(true);
    fetchWeather(debounceCity)
      .then((data) => setWeatherData(data))
      .finally(() => setLoading(false));
  }, [debounceCity]);

  return (
    <>
      <h1>Weather App</h1>
      <div className="card">
        <div className="card-body">
          <input
            className="input-card"
            type="text"
            placeholder="enter city"
            value={cityInput}
            onChange={handleOnChange}
          />

          {!cityInput && <p>Silakan masukkan nama kota</p>}

          {loading && <p>Loading...</p>}

          {weatherData && !loading && (
            <>
              <h2 className="text-input">{weatherData.city.toUpperCase()}</h2>
              <h2 className="text-input">{weatherData.temperature}°C</h2>
            </>
          )}
        </div>
      </div>
    </>
  );
}
