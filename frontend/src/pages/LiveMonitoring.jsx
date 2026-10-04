import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function LiveMonitoring({ data, history, onRefresh, refreshing }) {
  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>Live Monitoring</h1>
          <p>Monitor water system readings in real time.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={onRefresh}
          disabled={refreshing}
        >
          {refreshing ? "↻ Refreshing..." : "↻ Refresh"}
        </button>
      </div>

      {/* Live status */}
      <div className="live-status">
        <span className="status-dot"></span>
        System is currently online
      </div>

      {/* Sensor cards */}
      <div className="monitor-cards">

        <div className="monitor-card">
          <div className="monitor-icon">💧</div>

          <div>
            <span>Water Level</span>
            <strong>
              {data ? Number(data.level).toFixed(1) : "--"}%
            </strong>
          </div>
        </div>

        <div className="monitor-card">
          <div className="monitor-icon">🌡️</div>

          <div>
            <span>Temperature</span>
            <strong>
              {data
                ? Number(data.temperature).toFixed(1)
                : "--"}°C
            </strong>
          </div>
        </div>

        <div className="monitor-card">
          <div className="monitor-icon">🚰</div>

          <div>
            <span>Pump Status</span>
            <strong className={data?.motor ? "pump-on" : "pump-off"}>
              {data?.motor ? "ON" : "OFF"}
            </strong>
          </div>
        </div>

        <div className="monitor-card">
          <div className="monitor-icon">🟢</div>

          <div>
            <span>Connection</span>
            <strong>ONLINE</strong>
          </div>
        </div>

      </div>

      {/* Tank visualization */}
      <div className="monitor-grid">

        <div className="panel tank-panel">

          <div className="panel-header">
            <div>
              <h2>Water Tank</h2>
              <p>Current tank level</p>
            </div>

            <span className="live-badge">● LIVE</span>
          </div>

          <div className="tank">

            <div
              className="water"
              style={{
                height: `${Math.min(
                  Math.max(Number(data?.level || 0), 0),
                  100
                )}%`,
              }}
            >
              <span>
                {data ? Number(data.level).toFixed(1) : "--"}%
              </span>
            </div>

          </div>

        </div>


        {/* Current sensor readings */}

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>Sensor Readings</h2>
              <p>Latest values received</p>
            </div>
          </div>

          <div className="sensor-row">
            <span>Water Level</span>
            <strong>
              {data ? Number(data.level).toFixed(1) : "--"}%
            </strong>
          </div>

          <div className="sensor-row">
            <span>Temperature</span>
            <strong>
              {data
                ? Number(data.temperature).toFixed(1)
                : "--"}°C
            </strong>
          </div>

          <div className="sensor-row">
            <span>Motor</span>
            <strong>
              {data?.motor ? "ON" : "OFF"}
            </strong>
          </div>

          <div className="sensor-row">
            <span>Last Sensor Reading</span>
            <strong>
              {data?.timestamp
                ? new Date(data.timestamp).toLocaleTimeString()
                : "--"}
            </strong>
          </div>

        </div>

      </div>


      {/* History chart */}

      <div className="panel monitoring-chart">

        <div className="panel-header">

          <div>
            <h2>Water Level — Recent Readings</h2>
            <p>Historical sensor data</p>
          </div>

          <span className="live-badge">
            AUTO REFRESH: 30s
          </span>

        </div>

        <div className="chart">
          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={history}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="time" />

              <YAxis domain={[0, 100]} />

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

    </div>
  );
}

export default LiveMonitoring;