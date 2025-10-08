import React, { useState } from "react";
import axios from "axios";

const weatherIcons = {
  clear: "☀️",
  cloudy: "☁️",
  rain: "🌧️",
  snow: "❄️",
  thunderstorm: "⚡",
  mist: "🌫️",
};

// Map description to icon
function getWeatherIcon(description) {
  const desc = description.toLowerCase();
  if (desc.includes("clear")) return weatherIcons.clear;
  if (desc.includes("cloud")) return weatherIcons.cloudy;
  if (desc.includes("rain")) return weatherIcons.rain;
  if (desc.includes("snow")) return weatherIcons.snow;
  if (desc.includes("thunder")) return weatherIcons.thunderstorm;
  if (desc.includes("mist") || desc.includes("fog")) return weatherIcons.mist;
  return "❓";
}

export default function Forecast() {
  const [address, setAddress] = useState("");
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cached, setCached] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const fetchForecast = async () => {
    if (!address.trim()) {
      setError("Please enter a location.");
      return;
    }
    setLoading(true);
    setError(null);
    setForecast(null);
    setCached(false);
    setShowDetails(false);

    try {
      const { data } = await axios.get("http://localhost:3000/forecast", { params: { address } });
      if (data.forecast) {
        setForecast(data.forecast);
        setCached(data.cached);
      } else {
        setError("Could not retrieve forecast. Try another location.");
      }
    } catch {
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchForecast();
  };

  return (
    <div
      className="container d-flex flex-column align-items-center justify-content-center min-vh-100 p-3"
      role="main"
    >
      <header className="mb-4 text-center">
        <h1 className="fw-bold text-primary">Weatherly</h1>
      </header>

      <section
        className="card shadow p-4 rounded-md"
        style={{ maxWidth: "400px", width: "100%" }}
        aria-live="polite"
      >
        <label htmlFor="locationInput" className="form-label fw-semibold">
          Enter city or zip code
        </label>
        <div className="input-group mb-3">
          <input
            id="locationInput"
            type="text"
            className={`form-control ${error ? "is-invalid" : ""}`}
            placeholder="Location"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-describedby="searchButton"
            aria-invalid={error ? "true" : "false"}
            aria-required="true"
            autoComplete="off"
            disabled={loading}
          />
          <button
            className="btn btn-primary"
            onClick={fetchForecast}
            id="searchButton"
            aria-label="Get forecast"
            disabled={loading}
          >
            {loading ? (
              <span
                className="spinner-border spinner-border-sm"
                role="status"
                aria-hidden="true"
              ></span>
            ) : (
              "Get Forecast"
            )}
          </button>
          {error && <div className="invalid-feedback">{error}</div>}
        </div>

        {forecast && (
          <>
            <div className="text-center mt-3" role="region" aria-live="polite" aria-atomic="true">
              <div style={{ fontSize: "4rem" }} aria-label={forecast.description} role="img" className="mb-2">
                {getWeatherIcon(forecast.description)}
              </div>

              <h2 className="fw-bold">{forecast.temperature}°C</h2>

              <p className="text-capitalize text-muted fs-5">{forecast.description}</p>

              <p className="mb-1 text-secondary">
                High: {forecast.high}°C | Low: {forecast.low}°C
              </p>

              <p className="mb-0 text-secondary" aria-live="off">
                Humidity: {forecast.humidity ?? "N/A"}% | Wind: {forecast.wind_speed ?? "N/A"} km/h
              </p>

              {cached && <p className="text-info fst-italic mt-2">Result served from cache</p>}

              <button
                className="btn btn-link mt-3 p-0"
                onClick={() => setShowDetails(!showDetails)}
                aria-expanded={showDetails}
                aria-controls="detailSection"
              >
                {showDetails ? "Hide Details ▲" : "Show Details ▼"}
              </button>

              {showDetails && (
                <section id="detailSection" className="mt-3 border-top pt-3 text-start small">
                  {/* Example extra details - add real data as available */}
                  <p>Sunrise: {forecast.sunrise ?? "N/A"}</p>
                  <p>Sunset: {forecast.sunset ?? "N/A"}</p>
                  {/* Additional forecast info can extend here */}
                </section>
              )}
            </div>
          </>
        )}
      </section>

      <footer className="mt-4 text-muted text-center small">
        Powered by OpenWeatherMap & Google Maps APIs
      </footer>
    </div>
  );
}
