import React, { useState } from "react";
import "./TemperatureConverter.css";

const TemperatureConverter = () => {
  const [celsius, setCelsius] = useState("");
  const fahrenheit = celsius === "" ? "" : (celsius * 9) / 5 + 32;

  return (
    <div className="converter">
      <h2>Temperature Converter</h2>
      <input
        type="number"
        value={celsius}
        onChange={(e) => setCelsius(e.target.value)}
        placeholder="Enter Celsius"
      />
      <p>
        {celsius === ""
          ? "Enter a value above 👆"
          : `Fahrenheit: ${fahrenheit.toFixed(2)}°F`}
      </p>
    </div>
  );
};

export default TemperatureConverter;
