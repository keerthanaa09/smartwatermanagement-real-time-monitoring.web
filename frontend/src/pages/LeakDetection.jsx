function LeakDetection({ data, prediction }) {
  const anomalyDetected = prediction?.anomaly === true;

  const anomalyScore = prediction
    ? Number(prediction.anomaly_score)
    : 0;

  const currentLevel = data
    ? Number(data.level)
    : 0;

  const motorOn = data?.motor === 1;

  return (
    <div className="page">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <h1>🚨 Leak Detection</h1>

          <p>
            AI-based monitoring for abnormal water-level
            behaviour.
          </p>
        </div>

        <div
          className={
            anomalyDetected
              ? "detection-status danger-status"
              : "detection-status safe-status"
          }
        >
          {anomalyDetected
            ? "⚠ ANOMALY DETECTED"
            : "✓ SYSTEM NORMAL"}
        </div>

      </div>


      {/* MAIN STATUS */}

      <div
        className={
          anomalyDetected
            ? "leak-status-card danger-card"
            : "leak-status-card safe-card"
        }
      >

        <div className="leak-status-icon">

          {anomalyDetected
            ? "🚨"
            : "🛡️"}

        </div>


        <div>

          <h2>
            {anomalyDetected
              ? "Possible Water Leak or Abnormal Behaviour"
              : "No Abnormal Water Behaviour Detected"}
          </h2>

          <p>

            {anomalyDetected
              ? "The AI anomaly detection model has identified unusual water-level behaviour. Please inspect the tank and plumbing system."
              : "The AI anomaly detection model currently reports normal water-level behaviour."}

          </p>

        </div>

      </div>


      {/* MONITORING CARDS */}

      <div className="leak-cards">

        {/* WATER LEVEL */}

        <div className="leak-card">

          <div className="leak-card-icon">
            💧
          </div>

          <span>
            Current Water Level
          </span>

          <strong>
            {currentLevel.toFixed(1)}%
          </strong>

        </div>


        {/* ANOMALY SCORE */}

        <div className="leak-card">

          <div className="leak-card-icon">
            📊
          </div>

          <span>
            Anomaly Score
          </span>

          <strong>
            {anomalyScore.toFixed(3)}
          </strong>

        </div>


        {/* PUMP */}

        <div className="leak-card">

          <div className="leak-card-icon">
            🚰
          </div>

          <span>
            Pump Status
          </span>

          <strong
            className={
              motorOn
                ? "pump-on"
                : "pump-off"
            }
          >
            {motorOn
              ? "ON"
              : "OFF"}
          </strong>

        </div>


        {/* AI STATUS */}

        <div className="leak-card">

          <div className="leak-card-icon">
            🤖
          </div>

          <span>
            AI Detector
          </span>

          <strong className="detector-active">
            ACTIVE
          </strong>

        </div>

      </div>


      {/* ANALYSIS */}

      <div className="leak-grid">

        <div className="panel">

          <div className="panel-header">

            <div>

              <h2>
                🔍 Detection Analysis
              </h2>

              <p>
                Current system conditions
              </p>

            </div>

          </div>


          <div className="detection-row">

            <span>
              Anomaly Status
            </span>

            <strong
              className={
                anomalyDetected
                  ? "text-danger"
                  : "text-safe"
              }
            >
              {anomalyDetected
                ? "DETECTED"
                : "NORMAL"}
            </strong>

          </div>


          <div className="detection-row">

            <span>
              Water Level
            </span>

            <strong>
              {currentLevel.toFixed(1)}%
            </strong>

          </div>


          <div className="detection-row">

            <span>
              Pump
            </span>

            <strong>
              {motorOn
                ? "ON"
                : "OFF"}
            </strong>

          </div>


          <div className="detection-row">

            <span>
              AI Monitoring
            </span>

            <strong className="text-safe">
              ACTIVE
            </strong>

          </div>

        </div>


        {/* HOW IT WORKS */}

        <div className="panel">

          <div className="panel-header">

            <div>

              <h2>
                🧠 How Detection Works
              </h2>

              <p>
                AI anomaly monitoring
              </p>

            </div>

          </div>


          <div className="detection-steps">

            <div className="detection-step">

              <span>1</span>

              <p>
                Monitor water-level changes
              </p>

            </div>


            <div className="detection-step">

              <span>2</span>

              <p>
                Analyse unusual level variations
              </p>

            </div>


            <div className="detection-step">

              <span>3</span>

              <p>
                Compare behaviour with learned patterns
              </p>

            </div>


            <div className="detection-step">

              <span>4</span>

              <p>
                Generate an anomaly warning
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* WARNING */}

      <div className="panel leak-note">

        <h2>
          ⚠️ Important
        </h2>

        <p>
          This system uses AI-based anomaly detection.
          An anomaly indicates unusual water behaviour
          and does not by itself confirm that a physical
          water leak exists. Check the tank, pipes,
          valves and pump when an alert appears.
        </p>

      </div>

    </div>
  );
}

export default LeakDetection;