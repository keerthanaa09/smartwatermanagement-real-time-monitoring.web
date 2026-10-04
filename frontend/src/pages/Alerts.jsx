function Alerts({ data, prediction }) {
  const currentLevel = data ? Number(data.level) : 0;
  const motorOn = data?.motor === 1;

  const anomalyDetected = prediction?.anomaly === true;
  const pumpSoon = prediction?.pump_soon === true;

  const alerts = [];

  // Water level alert
  if (currentLevel < 20) {
    alerts.push({
      type: "danger",
      icon: "🚨",
      title: "Low Water Level",
      message: `Water level is critically low at ${currentLevel.toFixed(1)}%.`,
      time: "Current reading",
    });
  } else if (currentLevel < 35) {
    alerts.push({
      type: "warning",
      icon: "⚠️",
      title: "Water Level Low",
      message: `Water level has dropped to ${currentLevel.toFixed(1)}%.`,
      time: "Current reading",
    });
  }

  // AI anomaly alert
  if (anomalyDetected) {
    alerts.push({
      type: "danger",
      icon: "🚨",
      title: "Abnormal Water Behaviour",
      message:
        "The AI anomaly detector has identified unusual water-level behaviour.",
      time: "AI detection",
    });
  }

  // Pump prediction alert
  if (pumpSoon) {
    alerts.push({
      type: "warning",
      icon: "🚰",
      title: "Pump May Be Required Soon",
      message:
        "The AI model predicts that the pump may need to be activated within the next 30 minutes.",
      time: "AI prediction",
    });
  }

  // Pump currently ON
  if (motorOn) {
    alerts.push({
      type: "info",
      icon: "💧",
      title: "Pump Currently Running",
      message: "The water pump is currently switched ON.",
      time: "Current reading",
    });
  }

  const hasAlerts = alerts.length > 0;

  return (
    <div className="page">

      {/* HEADER */}

      <div className="page-header">
        <div>
          <h1>🔔 Alerts</h1>
          <p>System alerts and AI-generated warnings.</p>
        </div>

        <div className={hasAlerts ? "detection-status danger-status" : "detection-status safe-status"}>
          {hasAlerts ? "⚠ ALERTS ACTIVE" : "✓ ALL SYSTEMS NORMAL"}
        </div>
      </div>

      {/* ALERT SUMMARY */}

      <div className="ai-cards">

        <div className="ai-card">
          <div className="ai-card-icon">🔔</div>
          <span>Total Alerts</span>
          <strong>{alerts.length}</strong>
          <small>Current system alerts</small>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon">💧</div>
          <span>Water Level</span>
          <strong>{currentLevel.toFixed(1)}%</strong>
          <small>Latest reading</small>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon">🚰</div>
          <span>Pump Status</span>
          <strong className={motorOn ? "pump-on" : "pump-off"}>
            {motorOn ? "ON" : "OFF"}
          </strong>
          <small>Current pump state</small>
        </div>

        <div className="ai-card">
          <div className="ai-card-icon">🤖</div>
          <span>AI Monitoring</span>
          <strong className="detector-active">ACTIVE</strong>
          <small>Continuous analysis</small>
        </div>

      </div>

      {/* ALERT LIST */}

      <div className="panel alerts-panel">

        <div className="panel-header">
          <div>
            <h2>🔔 Current Alerts</h2>
            <p>Warnings generated from current system conditions.</p>
          </div>
        </div>

        {!hasAlerts ? (
          <div className="no-alerts">
            <div className="no-alerts-icon">✓</div>

            <h2>No Active Alerts</h2>

            <p>
              The water management system is currently operating
              without detected alert conditions.
            </p>
          </div>
        ) : (
          <div className="alert-list">

            {alerts.map((alert, index) => (
              <div
                className={`alert-item ${alert.type}`}
                key={index}
              >

                <div className="alert-icon">
                  {alert.icon}
                </div>

                <div className="alert-content">

                  <h3>{alert.title}</h3>

                  <p>{alert.message}</p>

                  <small>{alert.time}</small>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* ALERT TYPES */}

      <div className="ai-grid">

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>🚨 Alert Types</h2>
              <p>Conditions monitored by the system.</p>
            </div>
          </div>

          <div className="model-status">

            <div className="model-status-row">
              <span>Low Water Level</span>
              <strong>Monitored</strong>
            </div>

            <div className="model-status-row">
              <span>AI Anomaly</span>
              <strong>Monitored</strong>
            </div>

            <div className="model-status-row">
              <span>Pump Prediction</span>
              <strong>Monitored</strong>
            </div>

            <div className="model-status-row">
              <span>Pump Status</span>
              <strong>Monitored</strong>
            </div>

          </div>

        </div>

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>🧠 Alert Processing</h2>
              <p>How alerts are generated.</p>
            </div>
          </div>

          <div className="ai-message success">

            ✓ The system continuously analyses sensor readings
            and AI predictions to identify conditions that may
            require attention.

          </div>

        </div>

      </div>

    </div>
  );
}

export default Alerts;