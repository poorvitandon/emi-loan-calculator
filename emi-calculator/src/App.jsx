import { useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("months");

  const [result, setResult] = useState(null);

  const calculateEMI = () => {
    let P = parseFloat(amount);
    let R = parseFloat(rate) / 12 / 100;
    let N = parseInt(time);

    if (type === "years") {
      N = N * 12;
    }

    if (!P || !R || !N) return;

    const emi =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    const total = emi * N;
    const interest = total - P;

    setResult({
      emi: emi.toFixed(2),
      total: total.toFixed(2),
      interest: interest.toFixed(2),
    });
  };

  const reset = () => {
    setAmount("");
    setRate("");
    setTime("");
    setResult(null);
  };

  return (
    <div className="container">
      <h1>EMI & Loan Calculator</h1>

      <div className="card">
        <input
          placeholder="Loan Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          placeholder="Interest Rate (%)"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <div className="row">
          <input
            placeholder="Time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <select onChange={(e) => setType(e.target.value)} value={type}>
            <option value="months">Months</option>
            <option value="years">Years</option>
          </select>
        </div>

        <div className="buttons">
          <button onClick={calculateEMI}>Calculate</button>
          <button onClick={reset} className="reset">Reset</button>
        </div>
      </div>

      {result && (
        <div className="result">
          <h2>Results</h2>
          <p><b>EMI:</b> ₹{result.emi}</p>
          <p><b>Total Payment:</b> ₹{result.total}</p>
          <p><b>Total Interest:</b> ₹{result.interest}</p>
        </div>
      )}

      {/* REQUIRED BUTTON */}
      <div className="footer">
        <button
          onClick={() => window.open("https://digitalheroesco.com", "_blank")}
        >
          Built for Digital Heroes
        </button>

        <p>
          Poorvi Tandon | your-email@gmail.com
        </p>
      </div>
    </div>
  );
}