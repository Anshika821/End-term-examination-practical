import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const checkNumber = () => {
    if (number === "") {
      setResult("Please enter a number!");
    } else if (number % 2 === 0) {
      setResult(`${number} is Even`);
    } else {
      setResult(`${number} is Odd`);
    }
  };

  return (
    <div className="container">
      <h2>Even & Odd Number Checker</h2>

      <input
        type="number"
        placeholder="Enter a number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />

      <button onClick={checkNumber}>Check</button>

      <p>{result}</p>
    </div>
  );
}

export default App;