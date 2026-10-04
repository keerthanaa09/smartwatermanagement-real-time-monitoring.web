import { useState } from "react";

function Settings() {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [aiMonitoring, setAiMonitoring] = useState(true);

  return (
    <div className="page">

      <div className="page-header">
        <div>
          <h1>⚙️ Settings</h1>
          <p>Configure your smart water management system.</p>
        </div>

        <div className="ai-status">
          ● SYSTEM CONFIGURATION
        </div>
      </div>

      {/* GENERAL SETTINGS */}

      <div className="panel settings-panel">

        <div className="panel-header">
          <div>
            <h2>🔧 General Settings</h2>
            <p>Configure dashboard behaviour.</p>
          </div>
        </div>

        <div className="settings-list">

          <div className="setting-row">
            <div>
              <h3>Automatic Refresh</h3>
              <p>
                Automatically refresh sensor data every 30 seconds.
              </p>
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={() => setAutoRefresh(!autoRefresh)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div>
              <h3>System Alerts</h3>
              <p>
                Enable alerts for unusual water-system conditions.
              </p>
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={alertsEnabled}
                onChange={() => setAlertsEnabled(!alertsEnabled)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div>
              <h3>AI Monitoring</h3>
              <p>
                Enable AI-based prediction and anomaly monitoring.
              </p>
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={aiMonitoring}
                onChange={() => setAiMonitoring(!aiMonitoring)}
              />
              <span className="slider"></span>
            </label>
          </div>

        </div>

      </div>

      {/* SYSTEM INFORMATION */}

      <div className="ai-grid">

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>📡 System Information</h2>
              <p>Current application configuration.</p>
            </div>
          </div>

          <div className="model-status">

            <div className="model-status-row">
              <span>Frontend</span>
              <strong>React + Vite</strong>
            </div>

            <div className="model-status-row">
              <span>Backend</span>
              <strong>FastAPI</strong>
            </div>

            <div className="model-status-row">
              <span>AI Models</span>
              <strong>3 Active</strong>
            </div>

            <div className="model-status-row">
              <span>Data Source</span>
              <strong>Sensor / CSV</strong>
            </div>

          </div>

        </div>

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>🤖 AI Configuration</h2>
              <p>Machine-learning components.</p>
            </div>
          </div>

          <div className="model-status">

            <div className="model-status-row">
              <span>Water-Level Forecast</span>
              <strong>Active</strong>
            </div>

            <div className="model-status-row">
              <span>Pump Classifier</span>
              <strong>Active</strong>
            </div>

            <div className="model-status-row">
              <span>Anomaly Detector</span>
              <strong>Active</strong>
            </div>

            <div className="model-status-row">
              <span>Forecast Window</span>
              <strong>30 Minutes</strong>
            </div>

          </div>

        </div>

      </div>

      {/* FUTURE HARDWARE */}

      <div className="panel settings-panel">

        <div className="panel-header">
          <div>
            <h2>🔌 Hardware Integration</h2>
            <p>Configuration for the upcoming IoT connection.</p>
          </div>
        </div>

        <div className="ai-message success">

          ✓ ESP8266 integration will allow this dashboard to receive
          real-time water-level and pump data directly from the
          physical water-management system.

        </div>

        <div className="model-status">

          <div className="model-status-row">
            <span>ESP8266</span>
            <strong>Pending Setup</strong>
          </div>

          <div className="model-status-row">
            <span>Water-Level Sensor</span>
            <strong>Pending Setup</strong>
          </div>

          <div className="model-status-row">
            <span>Pump Monitoring</span>
            <strong>Pending Setup</strong>
          </div>

          <div className="model-status-row">
            <span>Mobile Alerts</span>
            <strong>Planned</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;