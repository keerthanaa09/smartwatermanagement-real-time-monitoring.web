function AIPredictions({ data, prediction, history }) {
  const currentLevel = prediction
    ? Number(prediction.current_level)
    : Number(data?.level || 0);

  const predictedLevel = prediction
    ? Number(prediction.predicted_level_30min)
    : 0;

  const pumpExpected = prediction?.pump_soon;

  const pumpProbability = prediction
    ? Number(prediction.pump_probability) * 100
    : 0;

  const difference = predictedLevel - currentLevel;

  return (
    <div className="page">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>🤖 AI Predictions</h1>
          <p>
            Machine learning analysis of your water system.
          </p>
        </div>

        <div className="ai-status">
          ● AI MODEL ACTIVE
        </div>
      </div>


      {/* Prediction Cards */}
      <div className="ai-cards">

        <div className="ai-card">
          <div className="ai-card-icon">
            💧
          </div>

          <span>Current Water Level</span>

          <strong>
            {currentLevel.toFixed(1)}%
          </strong>

          <small>
            Latest sensor reading
          </small>
        </div>


        <div className="ai-card prediction-highlight">
          <div className="ai-card-icon">
            🔮
          </div>

          <span>Predicted Level</span>

          <strong>
            {predictedLevel.toFixed(1)}%
          </strong>

          <small>
            Expected after 30 minutes
          </small>
        </div>


        <div className="ai-card">
          <div className="ai-card-icon">
            🚰
          </div>

          <span>Pump Expected</span>

          <strong
            className={
              pumpExpected
                ? "pump-on"
                : "pump-off"
            }
          >
            {pumpExpected ? "YES" : "NO"}
          </strong>

          <small>
            AI pump prediction
          </small>
        </div>


        <div className="ai-card">
          <div className="ai-card-icon">
            📊
          </div>

          <span>Pump Probability</span>

          <strong>
            {pumpProbability.toFixed(1)}%
          </strong>

          <small>
            Model confidence
          </small>
        </div>

      </div>


      {/* Prediction Analysis */}
      <div className="ai-grid">

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>🔮 Prediction Analysis</h2>
              <p>
                Comparison between current and predicted
                water levels.
              </p>
            </div>
          </div>


          <div className="prediction-comparison">

            <div className="comparison-row">
              <span>Current Level</span>

              <strong>
                {currentLevel.toFixed(1)}%
              </strong>
            </div>


            <div className="comparison-row">
              <span>30-Minute Prediction</span>

              <strong>
                {predictedLevel.toFixed(1)}%
              </strong>
            </div>


            <div className="comparison-row">
              <span>Expected Change</span>

              <strong
                className={
                  difference < 0
                    ? "change-down"
                    : "change-up"
                }
              >
                {difference > 0 ? "+" : ""}
                {difference.toFixed(1)}%
              </strong>
            </div>


            <div className="comparison-row">
              <span>Pump Activation</span>

              <strong>
                {pumpExpected
                  ? "Expected"
                  : "Not Expected"}
              </strong>
            </div>

          </div>

        </div>


        {/* Model Information */}

        <div className="panel">

          <div className="panel-header">
            <div>
              <h2>🧠 Model Status</h2>
              <p>
                Current AI system status.
              </p>
            </div>
          </div>


          <div className="model-status">

            <div className="model-status-row">
              <span>Prediction Model</span>
              <strong>Active</strong>
            </div>

            <div className="model-status-row">
              <span>Pump Classifier</span>
              <strong>Active</strong>
            </div>

            <div className="model-status-row">
              <span>Data Source</span>
              <strong>Sensor Data</strong>
            </div>

            <div className="model-status-row">
              <span>Prediction Window</span>
              <strong>30 Minutes</strong>
            </div>

          </div>

        </div>

      </div>


      {/* Explanation */}

      <div className="panel ai-explanation">

        <div className="panel-header">

          <div>
            <h2>💡 AI Interpretation</h2>

            <p>
              Explanation of the current prediction.
            </p>
          </div>

        </div>


        {pumpExpected ? (

          <div className="ai-message warning">
            🚰 The AI model predicts that the water
            pump may be required soon. The predicted
            water level indicates that the tank may
            require additional water.
          </div>

        ) : (

          <div className="ai-message success">
            ✓ The AI model currently predicts that
            the pump will not be required within the
            next 30 minutes.
          </div>

        )}

      </div>

    </div>
  );
}

export default AIPredictions;