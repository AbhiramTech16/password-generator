import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [number, setNumber] = useState(true);
  const [symbol, setSymbol] = useState(true);

  const generatePassword = () => {
    let chars = "";
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (number) chars += "0123456789";
    if (symbol) chars += "!@#$%^&*()_+";

    if (chars === "") {
      alert("Select atleast one option");
      return;
    }

    let generated = "";
    for (let i = 0; i < length; i++) {
      const randomindex = Math.floor(Math.random() * chars.length);
      generated += chars[randomindex];
    }

    setPassword(generated);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    alert("password copied");
  };
  return (
    <div className="container">
      <h1>Password Generator</h1>
      <input type="text" value={password} readOnly className="password" />

      <div>
        <label>length:{length}</label>
        <input
          type="range"
          min="6"
          max="20"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
      </div>
      <div className="options">
        <label>
          <input
            type="checkbox"
            checked={upper}
            onChange={() => setUpper(!upper)}
          />
          uppercase
        </label>
        <label>
          <input
            type="checkbox"
            checked={lower}
            onChange={() => setLower(!lower)}
          />
          lowercase
        </label>
        <label>
          <input
            type="checkbox"
            checked={number}
            onChange={() => setNumber(!number)}
          />
          number
        </label>
        <label>
          <input
            type="checkbox"
            checked={symbol}
            onChange={() => setSymbol(!symbol)}
          />
          symbol
        </label>
      </div>
      <button onClick={generatePassword}>generate</button>
      <button onClick={copyPassword}>Copy</button>
    </div>
  );
}
export default App;
