import { useState } from "react";

const API_URL = "https://zohaibhaider-fraud-detector-api.hf.space";

export default function App() {
  const [rowId, setRowId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function analyse(row) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/predict-by-id?row=${row}`);
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Something went wrong");
      }
      const json = await res.json();
      setResult(json);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  }

  const isFraud = result?.prediction === "FRAUD";

  return (
    <div style={{ minHeight: "100vh", background: "#0f1117", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', sans-serif", padding: "20px" }}>
      <div style={{ width: "100%", maxWidth: "520px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <span style={{ background: "#1e3a5f", color: "#60a5fa", fontSize: "11px", fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", padding: "4px 14px", borderRadius: "20px", display: "inline-block", marginBottom: "14px" }}>
            ML Powered · Live API
          </span>
          <h1 style={{ color: "#fff", fontSize: "28px", fontWeight: 700, margin: "0 0 8px" }}>Fraud Detector</h1>
          <p style={{ color: "#6b7280", fontSize: "13px", margin: 0 }}>Random Forest · 99.96% accuracy · 284,807 transactions</p>
        </div>

        {/* Card */}
        <div style={{ background: "#1a1d27", border: "1px solid #2a2d3e", borderRadius: "16px", padding: "32px" }}>

          {/* Input */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#9ca3af", marginBottom: "8px" }}>
              Transaction Number
            </label>
            <input
              type="number"
              min="1"
              max="1000"
              placeholder="e.g. 542"
              value={rowId}
              onChange={e => setRowId(e.target.value)}
              onKeyDown={e => e.key === "Enter" && rowId && analyse(rowId)}
              style={{ width: "100%", padding: "12px 16px", background: "#0f1117", border: "1px solid #2a2d3e", borderRadius: "10px", color: "#fff", fontSize: "15px", outline: "none", boxSizing: "border-box" }}
            />
            <p style={{ fontSize: "11px", color: "#4b5563", marginTop: "6px" }}>
              Enter any number from 1 to 1000
            </p>
          </div>

          {/* Analyse button */}
          <button
            onClick={() => rowId && analyse(rowId)}
            disabled={!rowId || loading}
            style={{ width: "100%", padding: "14px", background: rowId ? "#2563eb" : "#1e2a40", color: rowId ? "white" : "#4b5563", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 600, cursor: rowId ? "pointer" : "not-allowed", marginBottom: "16px" }}>
            {loading ? "Analysing..." : "Analyse Transaction"}
          </button>

          {/* Quick test buttons */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
            <button onClick={() => { setRowId("542"); analyse("542"); }}
              style={{ flex: 1, padding: "10px", background: "#2d0f0f", border: "1px solid #7f1d1d", borderRadius: "8px", color: "#f87171", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
              Try Fraud (542)
            </button>
            <button onClick={() => { setRowId("4921"); analyse("4921"); }}
              style={{ flex: 1, padding: "10px", background: "#2d0f0f", border: "1px solid #7f1d1d", borderRadius: "8px", color: "#f87171", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
              Try Fraud (4921) ⚠️ out of range
            </button>
            <button onClick={() => { setRowId("1"); analyse("1"); }}
              style={{ flex: 1, padding: "10px", background: "#0d2318", border: "1px solid #14532d", borderRadius: "8px", color: "#4ade80", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
              Try Normal (1)
            </button>
          </div>
          <p style={{ fontSize: "11px", color: "#4b5563", marginBottom: "20px" }}>
            Known fraud rows: 542, 624 · Known normal rows: 1, 500
          </p>

          {/* Error */}
          {error && (
            <div style={{ background: "#2d0f0f", border: "1px solid #7f1d1d", borderRadius: "10px", padding: "16px", color: "#f87171", fontSize: "13px", marginBottom: "16px" }}>
              {error}
            </div>
          )}

          {/* Result */}
          {result && !loading && (
            <div style={{ background: isFraud ? "#2d0f0f" : "#0d2318", border: `1px solid ${isFraud ? "#7f1d1d" : "#14532d"}`, borderRadius: "12px", padding: "28px", textAlign: "center" }}>

              <div style={{ fontSize: "30px", fontWeight: 800, letterSpacing: "2px", color: isFraud ? "#f87171" : "#4ade80", marginBottom: "6px" }}>
                {result.prediction}
              </div>
              <div style={{ color: "#6b7280", fontSize: "13px", marginBottom: "24px" }}>
                Transaction #{result.row}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                <span style={{ color: "#9ca3af" }}>Fraud probability</span>
                <span style={{ color: "#e5e7eb", fontWeight: 600 }}>{result.fraud_probability}%</span>
              </div>
              <div style={{ height: "6px", background: "#2a2d3e", borderRadius: "4px", marginBottom: "16px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${result.fraud_probability}%`, background: "#ef4444", borderRadius: "4px" }} />
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                <span style={{ color: "#9ca3af" }}>Normal probability</span>
                <span style={{ color: "#e5e7eb", fontWeight: 600 }}>{result.normal_probability}%</span>
              </div>
              <div style={{ height: "6px", background: "#2a2d3e", borderRadius: "4px", marginBottom: "20px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${result.normal_probability}%`, background: "#22c55e", borderRadius: "4px" }} />
              </div>

              <div style={{ background: "#0f1117", borderRadius: "8px", padding: "12px 16px", marginBottom: "12px" }}>
                <div style={{ fontSize: "11px", color: "#4b5563", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>Recommended Action</div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: isFraud ? "#f87171" : "#4ade80" }}>{result.action}</div>
              </div>

              <span style={{ display: "inline-block", fontSize: "11px", padding: "3px 12px", borderRadius: "20px", fontWeight: 500, background: result.model_was_correct ? "#14532d" : "#7f1d1d", color: result.model_was_correct ? "#86efac" : "#fca5a5" }}>
                {result.model_was_correct ? "Model was correct" : "Model was wrong"} — actual: {result.actual_label}
              </span>
            </div>
          )}

          {/* Stats */}
          <div style={{ display: "flex", gap: "10px", marginTop: "24px" }}>
            {[["99.96%", "Accuracy"], ["284,807", "Transactions"], ["82%", "Fraud recall"]].map(([val, label]) => (
              <div key={label} style={{ flex: 1, background: "#0f1117", border: "1px solid #2a2d3e", borderRadius: "10px", padding: "12px", textAlign: "center" }}>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "#60a5fa" }}>{val}</div>
                <div style={{ fontSize: "11px", color: "#4b5563", marginTop: "4px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#374151", fontSize: "12px", marginTop: "16px" }}>
          API hosted on Hugging Face · zohaibhaider-fraud-detector-api.hf.space
        </p>
      </div>
    </div>
  );
}