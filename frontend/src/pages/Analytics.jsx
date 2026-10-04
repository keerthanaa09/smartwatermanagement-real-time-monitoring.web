import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

function Analytics({ history, data }) {
  const chartData = history || [];

  const levels = chartData.map((item) => Number(item.level)).filter((v) => !isNaN(v));

  const averageLevel =
    levels.length > 0
      ? levels.reduce((sum, value) => sum + value, 0) / levels.length
      : 0;

  const highestLevel = levels.length > 0 ? Math.max(...levels) : 0;
  const lowestLevel = levels.length > 0 ? Math.min(...levels) : 0;

  const pumpReadings = chartData.filter((item) => Number(item.motor) === 1).length;
  const pumpOffReadings = chartData.length - pumpReadings;

  const pumpData = [
    {
      name: "Pump",
      ON: pumpReadings,
      OFF: pumpOffReadings,
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>📊 Analytics</h1>
          <p>Analyse historical water-system performance.</p>
        </div>

        <div className="ai-status">
          ● ANALYTICS ACTIVE
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <div className="ai-cards">

        <div className="ai-card">
          <div className="ai-card-icon">📈</div>
          <span>Average Level</span>
          <strong>{averageLevel.toFixed(1)}%</strong>
          <small>Historical average</small>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon">⬆️</div>
          <span>Highest Level</span>
          <strong>{highestLevel.toFixed(1)}%</strong>
          <small>Highest recorded level</small>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon">⬇️</div>
          <span>Lowest Level</span>
          <strong>{lowestLevel.toFixed(1)}%</strong>
          <small>Lowest recorded level</small>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon">🚰</div>
          <span>Current Pump</span>
          <strong className={data?.motor ? "pump-on" : "pump-off"}>
            {data?.motor ? "ON" : "OFF"}
          </strong>
          <small>Latest pump status</small>
        </div>

      </div>

      {/* WATER LEVEL CHART */}

      <div className="panel analytics-panel">

        <div className="panel-header">
          <div>
            <h2>💧 Water Level History</h2>
            <p>Recent water-level readings from the system.</p>
          </div>
        </div>

        <div className="chart analytics-chart">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={chartData}>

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

      {/* PUMP ANALYTICS */}

      <div className="panel analytics-panel">

        <div className="panel-header">
          <div>
            <h2>🚰 Pump Activity</h2>
            <p>Distribution of pump ON and OFF readings.</p>
          </div>
        </div>

        <div className="chart analytics-chart">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={pumpData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="ON"
                fill="#2563eb"
              />

              <Bar
                dataKey="OFF"
                fill="#94a3b8"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* ANALYTICS DETAILS */}

      <div className="ai-grid">

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>📋 System Statistics</h2>
              <p>Summary of available historical readings.</p>
            </div>
          </div>

          <div className="model-status">

            <div className="model-status-row">
              <span>Total Readings</span>
              <strong>{chartData.length}</strong>
            </div>

            <div className="model-status-row">
              <span>Average Water Level</span>
              <strong>{averageLevel.toFixed(1)}%</strong>
            </div>

            <div className="model-status-row">
              <span>Maximum Level</span>
              <strong>{highestLevel.toFixed(1)}%</strong>
            </div>

            <div className="model-status-row">
              <span>Minimum Level</span>
              <strong>{lowestLevel.toFixed(1)}%</strong>
            </div>

          </div>

        </div>

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>🤖 Analytics Insight</h2>
              <p>Automatic interpretation of the readings.</p>
            </div>
          </div>

          <div className="ai-message success">

            ✓ The analytics module is analysing historical water-level
            readings and pump activity. These statistics can help identify
            usage patterns and unusual changes in the water system.

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;