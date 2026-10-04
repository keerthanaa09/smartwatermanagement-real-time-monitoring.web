import { useEffect, useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import LiveMonitoring from "./pages/LiveMonitoring";
import AIPredictions from "./pages/AIPredictions";
import LeakDetection from "./pages/LeakDetection";
import Analytics from "./pages/Analytics";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";
import "./App.css";

const API_URL = "https://smartwater-backend-production-93f4.up.railway.app";

function App() {
  const [data, setData] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState("dashboard");

  // --------------------------------------------------
  // FETCH DATA FROM FASTAPI
  // --------------------------------------------------

  const fetchData = async () => {
    try {
      setRefreshing(true);
      setError("");

      const [dataResponse, predictionResponse, historyResponse] =
        await Promise.all([
          fetch(`${API_URL}/api/data`),
          fetch(`${API_URL}/api/predict`),
          fetch(`${API_URL}/api/history`),
        ]);

      if (
        !dataResponse.ok ||
        !predictionResponse.ok ||
        !historyResponse.ok
      ) {
        throw new Error("Backend request failed");
      }

      const dataResult = await dataResponse.json();
      const predictionResult = await predictionResponse.json();
      const historyResult = await historyResponse.json();

      setData(dataResult);
      setPrediction(predictionResult);

      const formattedHistory = historyResult.map((item) => ({
        time: new Date(item.timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        level: Number(item.level),
      }));

      setHistory(formattedHistory);

      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);

      setError(
        "Unable to connect to the Smart Water backend. Make sure FastAPI is running."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // --------------------------------------------------
  // INITIAL LOAD + AUTO REFRESH EVERY 30 SECONDS
  // --------------------------------------------------

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // --------------------------------------------------
  // LOADING SCREEN
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>

        <h2>Loading Smart Water System...</h2>

        <p>Connecting to AI monitoring system</p>
      </div>
    );
  }

  // --------------------------------------------------
  // MAIN APPLICATION
  // --------------------------------------------------

  return (
    <div className="app">

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="logo">

          <div className="logo-icon">
            💧
          </div>

          <div>
            <h2>SmartWater</h2>

            <span>
              AI Management System
            </span>
          </div>

        </div>


        {/* NAVIGATION */}

        <nav>

          <a
            className={
              currentPage === "dashboard"
                ? "active"
                : ""
            }
            onClick={() =>
              setCurrentPage("dashboard")
            }
          >
            📊 Dashboard
          </a>


          <a
            className={
              currentPage === "monitoring"
                ? "active"
                : ""
            }
            onClick={() =>
              setCurrentPage("monitoring")
            }
          >
            💧 Live Monitoring
          </a>


          <a
            className={
              currentPage === "ai"
                ? "active"
                : ""
            }
            onClick={() => setCurrentPage("ai")}
          >
            🤖 AI Predictions
          </a>


          <a
            className={
              currentPage === "leak"
                ? "active"
                : ""
            }
            onClick={() => setCurrentPage("leak")}
          >
            🚨 Leak Detection
          </a>


          <button
            className={`nav-item ${currentPage === "analytics" ? "active" : ""}`}
            onClick={() => setCurrentPage("analytics")}
          >
            <span>📊</span>
            Analytics
          </button>


          <a
            className={`nav-item ${currentPage === "alerts" ? "active" : ""}`}
            onClick={() => setCurrentPage("alerts")}
          >
            🔔 Alerts
          </a>


          <button
            className={`nav-item ${
              currentPage === "settings" ? "active" : ""
            }`}
            onClick={() => setCurrentPage("settings")}
          >
            <span>⚙️</span>
            Settings
          </button>

        </nav>


        {/* SYSTEM STATUS */}

        <div className="system-status">

          <div className="status-dot"></div>

          <div>
            <strong>
              System Online
            </strong>

            <span>
              Backend connected
            </span>
          </div>

        </div>

      </aside>


      {/* =================================================
          MAIN AREA
      ================================================= */}

      <main className="main">

        {/* =================================================
            LIVE MONITORING PAGE
        ================================================= */}

        {currentPage === "monitoring" ? (

          <LiveMonitoring
            data={data}
            history={history}
            onRefresh={fetchData}
            refreshing={refreshing}
          />

        ) : currentPage === "ai" ? (

          <AIPredictions
            data={data}
            prediction={prediction}
            history={history}
          />

        ) : currentPage === "leak" ? (

          <LeakDetection
            data={data}
            prediction={prediction}
          />

        ) : currentPage === "analytics" ? (
          <Analytics
            history={history}
            data={data}
          />
        ) : currentPage === "alerts" ? (
          <Alerts
            data={data}
            prediction={prediction}
          />
        ) :  currentPage === "settings" ? (
          <Settings />
        ) : (

          /* =================================================
             DASHBOARD PAGE
          ================================================= */

          <>

            {/* HEADER */}

            <header className="header">

              <div>

                <h1>
                  Water Management Dashboard
                </h1>

                <p>
                  Monitor your water system and AI
                  predictions in real time.
                </p>

                {lastUpdated && (
                  <small className="last-updated">
                    Last updated:{" "}
                    {lastUpdated.toLocaleTimeString()}
                  </small>
                )}

              </div>


              <button
                className="refresh-btn"
                onClick={fetchData}
                disabled={refreshing}
              >
                {refreshing
                  ? "↻ Refreshing..."
                  : "↻ Refresh"}
              </button>

            </header>


            {/* ERROR */}

            {error && (
              <div className="error-box">
                ⚠️ {error}
              </div>
            )}


            {/* =================================================
                SUMMARY CARDS
            ================================================= */}

            <section className="cards">

              {/* WATER LEVEL */}

              <div className="card water-card">

                <div className="card-top">

                  <span>
                    💧
                  </span>

                  <small>
                    Current
                  </small>

                </div>


                <h2>
                  {data
                    ? Number(data.level).toFixed(1)
                    : "--"}
                  %
                </h2>


                <p>
                  Water Level
                </p>


                <div className="progress">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(
                        Math.max(
                          Number(data?.level || 0),
                          0
                        ),
                        100
                      )}%`,
                    }}
                  ></div>

                </div>

              </div>


              {/* TEMPERATURE */}

              <div className="card">

                <div className="card-top">

                  <span>
                    🌡️
                  </span>

                  <small>
                    Sensor
                  </small>

                </div>


                <h2>
                  {data
                    ? Number(
                        data.temperature
                      ).toFixed(1)
                    : "--"}
                  °C
                </h2>


                <p>
                  Temperature
                </p>

              </div>


              {/* PUMP */}

              <div className="card">

                <div className="card-top">

                  <span>
                    🚰
                  </span>

                  <small>
                    Status
                  </small>

                </div>


                <h2
                  className={
                    data?.motor
                      ? "pump-on"
                      : "pump-off"
                  }
                >
                  {data?.motor
                    ? "ON"
                    : "OFF"}
                </h2>


                <p>
                  Water Pump
                </p>

              </div>


              {/* SYSTEM */}

              <div className="card">

                <div className="card-top">

                  <span>
                    🟢
                  </span>

                  <small>
                    System
                  </small>

                </div>


                <h2>
                  Normal
                </h2>


                <p>
                  System Status
                </p>

              </div>

            </section>


            {/* =================================================
                CHART + AI PREDICTION
            ================================================= */}

            <section className="content-grid">

              {/* WATER LEVEL CHART */}

              <div className="panel chart-panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      Water Level Monitoring
                    </h2>

                    <p>
                      Recent water-level readings
                    </p>

                  </div>


                  <span className="live-badge">
                    ● LIVE
                  </span>

                </div>


                <div className="chart">

                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >

                    <LineChart
                      data={history}
                    >

                      <CartesianGrid
                        strokeDasharray="3 3"
                      />

                      <XAxis
                        dataKey="time"
                      />

                      <YAxis
                        domain={[0, 100]}
                      />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="level"
                        stroke="#2563eb"
                        strokeWidth={3}
                        dot={false}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

              </div>


              {/* AI PREDICTION */}

              <div className="panel prediction-panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      🤖 AI Prediction
                    </h2>

                    <p>
                      Machine learning analysis
                    </p>

                  </div>

                </div>


                <div className="prediction-item">

                  <span>
                    Current Level
                  </span>

                  <strong>
                    {prediction
                      ? Number(
                          prediction.current_level
                        ).toFixed(1)
                      : "--"}
                    %
                  </strong>

                </div>


                <div className="prediction-item">

                  <span>
                    Predicted Level (30 min)
                  </span>

                  <strong>
                    {prediction
                      ? Number(
                          prediction.predicted_level_30min
                        ).toFixed(1)
                      : "--"}
                    %
                  </strong>

                </div>


                <div className="prediction-item">

                  <span>
                    Pump Expected
                  </span>

                  <strong>
                    {prediction?.pump_soon
                      ? "YES"
                      : "NO"}
                  </strong>

                </div>


                <div className="prediction-item">

                  <span>
                    Pump Probability
                  </span>

                  <strong>
                    {prediction
                      ? (
                          Number(
                            prediction.pump_probability
                          ) * 100
                        ).toFixed(1)
                      : "--"}
                    %
                  </strong>

                </div>

              </div>

            </section>


            {/* =================================================
                ALERTS
            ================================================= */}

            <section className="panel alerts-panel">

              <div className="panel-header">

                <div>

                  <h2>
                    🚨 System Alerts
                  </h2>

                  <p>
                    AI-generated system notifications
                  </p>

                </div>

              </div>


              {/* ANOMALY */}

              {prediction?.anomaly ? (

                <div className="alert danger">

                  <span className="alert-icon">
                    🚨
                  </span>

                  <div>

                    <strong>
                      Possible Water Anomaly Detected
                    </strong>

                    <p>
                      The AI model has detected unusual
                      water-level behaviour. Check the
                      tank and plumbing system.
                    </p>

                  </div>

                </div>

              ) : (

                <div className="alert success">

                  <span className="alert-icon">
                    ✓
                  </span>

                  <div>

                    <strong>
                      No Abnormal Water Behaviour
                    </strong>

                    <p>
                      The AI anomaly detector currently
                      reports normal water-level behaviour.
                    </p>

                  </div>

                </div>

              )}


              {/* PUMP WARNING */}

              {prediction?.pump_soon && (

                <div className="alert warning">

                  <span className="alert-icon">
                    🚰
                  </span>

                  <div>

                    <strong>
                      Pump May Activate Soon
                    </strong>

                    <p>
                      The AI pump classifier predicts
                      pump activation within the next
                      30 minutes.
                    </p>

                  </div>

                </div>

              )}

            </section>


            {/* FOOTER */}

            <footer>

              <span>
                Smart Water Management System
              </span>

              <span>
                AI + IoT + Machine Learning
              </span>

            </footer>

          </>

        )}

      </main>

    </div>
  );
}

export default App;