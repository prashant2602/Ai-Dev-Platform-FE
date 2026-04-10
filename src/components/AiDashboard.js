import React, { useState } from "react";
import axios from "axios";

function AiDashboard() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const callApi = async (endpoint) => {
    try {
      setLoading(true);
      const BASE_URL = "https://ai-dev-platform-backend-k5ds.onrender.com";
      const response = await axios.post(
        `${BASE_URL}/api/ai/${endpoint}`,
        { input }
      );
      setResult(response.data.result);
    } catch (error) {
      setResult("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f6f8",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <div style={{
        maxWidth: "1100px",
        margin: "auto",
        background: "white",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
      }}>
        <h1 style={{ marginBottom: "20px" }}>
          🚀 AI Developer Productivity Platform
        </h1>

        <textarea
          rows="12"
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "12px",
            border: "1px solid #ccc",
            fontSize: "15px"
          }}
          placeholder="Paste Java code, React code, or system requirement..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
          <button onClick={() => callApi("review")}>🔍 Code Review</button>
          <button onClick={() => callApi("testcases")}>🧪 Generate Tests</button>
          <button onClick={() => callApi("aws")}>☁️ AWS Recommend</button>
        </div>

        <div style={{
          marginTop: "30px",
          background: "#fafafa",
          padding: "20px",
          borderRadius: "12px",
          border: "1px solid #eee"
        }}>
          <h2>AI Response</h2>
          <pre style={{
            whiteSpace: "pre-wrap",
            lineHeight: "1.6",
            fontSize: "15px"
          }}>
            {loading ? "⏳ AI is thinking..." : result}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default AiDashboard;
