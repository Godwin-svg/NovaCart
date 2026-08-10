import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [backendStatus, setBackendStatus] = useState("Connecting...");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch("http://localhost:4000/api/status");

        if (!response.ok) {
          throw new Error(`Backend returned HTTP ${response.status}`);
        }

        const data = await response.json();

        setBackendStatus(data.status);
        setMessage(data.message);
      } catch (error) {
        console.error("Backend connection failed:", error);
        setBackendStatus("unavailable");
        setMessage("The frontend could not connect to the NovaCart backend.");
      }
    }

    checkBackend();
  }, []);

  return (
    <main>
      <h1>NovaCart</h1>
      <p>Your trusted ecommerce platform.</p>

      <section>
        <h2>Platform Status</h2>
        <p>
          Backend: <strong>{backendStatus}</strong>
        </p>
        <p>{message}</p>
      </section>
    </main>
  );
}

export default App;