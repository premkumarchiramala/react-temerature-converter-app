import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [temperature, setTemperature] = useState("");
  const [unit, setUnit] = useState("C");
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("");

  const convertTemperature = () => {
    if (temperature === "") {
      setResult("Please enter temperature");
      setStatus("");
      return;
    }

    const temp = parseFloat(temperature);

    let celsius, fahrenheit, kelvin;

    if (unit === "C") {
      celsius = temp;
      fahrenheit = (temp * 9) / 5 + 32;
      kelvin = temp + 273.15;
    }

    if (unit === "F") {
      celsius = ((temp - 32) * 5) / 9;
      fahrenheit = temp;
      kelvin = celsius + 273.15;
    }

    if (unit === "K") {
      celsius = temp - 273.15;
      fahrenheit = (celsius * 9) / 5 + 32;
      kelvin = temp;
    }

    // Temperature status based on Celsius
    if (celsius < 20) {
      setStatus("❄️ Cold");
    } else if (celsius >= 20 && celsius <= 35) {
      setStatus("🌤️ Normal");
    } else {
      setStatus("🔥 Hot");
    }

    setResult(`
Celsius: ${celsius.toFixed(2)} °C
Fahrenheit: ${fahrenheit.toFixed(2)} °F
Kelvin: ${kelvin.toFixed(2)} K
    `);
  };

  const resetData = () => {
    setTemperature("");
    setUnit("C");
    setResult("");
    setStatus("");
  };

  return (
    <div className="container">
      <div className="converter-box">
        <h1>Temperature Converter</h1>

        <input
          type="number"
          placeholder="Enter Temperature"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />

        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="C">Celsius</option>
          <option value="F">Fahrenheit</option>
          <option value="K">Kelvin</option>
        </select>

        <button onClick={convertTemperature}>Convert</button>

        <button onClick={resetData} className="reset-btn">
          Reset
        </button>

        {result && <pre>{result}</pre>}

        {status && <h2 className="status">{status}</h2>}
      </div>
    </div>
  );
};

export default App;