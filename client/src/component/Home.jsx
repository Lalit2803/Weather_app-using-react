import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [message, setMessage] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    setMessage("Loading...");
    setWeather(null);

    try {
      // 1. Get coordinates
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results?.length) {
        setMessage("City not found.");
        return;
      }
      console.log(geoData);

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2. Get weather
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();
      console.log(weatherData)



      setWeather({
        city: `${name}, ${country}`,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
        time: weatherData.current_weather.time,
      });

      setMessage("");
    } catch {
      setMessage("Something went wrong.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100 p-4 font-sans">
      <h1 className="text-2xl font-bold mb-6">🌤 Weather Now</h1>

      {/* Search Section */}
      <div className="flex gap-2 mb-6">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city..."
          className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={fetchWeather}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {/* Message */}
      {message && <p className="text-gray-600 mb-4">{message}</p>}

      {/* Weather Card */}
      {weather && (
        <div className="bg-white rounded-2xl shadow-lg p-6 w-72 text-center">
          <h2 className="text-xl font-semibold">{weather.city}</h2>
          <p className="text-4xl mt-2">{weather.temp}°C</p>
          <p className="text-gray-600">💨 Wind: {weather.wind} km/h</p>
          <p className="text-gray-400 text-sm mt-2">⏰ {weather.time}</p>
        </div>
      )}
    </div>
  );
}
