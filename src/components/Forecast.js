import React, { useState } from "react";
import axios from "axios";

export default function Forecast() {
  const [address, setAddress] = useState("");
  const [forecast, setForecast] = useState(null);
  const [cached, setCached] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchForecast = async () => {
    if (!address.trim()) {
      setError("Address cannot be empty");
      return;
    }
    setLoading(true);
    setError("");
    setForecast(null);
    setCached(false);

    try {
      const { data } = await axios.get("http://localhost:3000/forecast", {
        params: { address },
      });
      setForecast(data.forecast);
      setCached(data.cached);
    } catch (e) {
      setError("Failed to retrieve forecast, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="mb-4">Weather Forecast</h1>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <button
        onClick={fetchForecast}
        className="btn btn-primary mb-3"
        disabled={loading}
      >
        {loading ? "Loading..." : "Get Forecast"}
      </button>

      {error && <div className="alert alert-danger">{error}</div>}

      {forecast && (
        <div className="card p-3">
          <p>Current Temperature: {forecast.temperature} °C</p>
          <p>High: {forecast.high} °C</p>
          <p>Low: {forecast.low} °C</p>
          <p>Description: {forecast.description}</p>
          {cached && <small className="text-muted">Result served from cache</small>}
        </div>
      )}
    </>
  );
}
