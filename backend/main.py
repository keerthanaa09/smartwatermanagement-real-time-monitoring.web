    ]


@app.get("/api/predict")
def predict():
    # The existing models were trained using the synthetic dataset.
    # Keep their existing prediction pipeline intact until sufficient
    # real sensor history is available and the models are validated for it.
    df = build_feature_frame(DATA_PATH)
    latest = df.iloc[-1:]
    X = latest[FEATURE_COLUMNS]

    predicted_level = level_model.predict(X)[0]

    anomaly_features = latest[
        [
            "level_diff_1",
            "level_diff_3",
            "level_roll_std_3",
            "level_roll_std_6",
            "level_roll_std_12",
            "temp",
            "motor"
        ]
    ]
    anomaly_prediction = anomaly_model.predict(anomaly_features)[0]
    anomaly_score = -anomaly_model.score_samples(anomaly_features)[0]

    pump_prediction = pump_model.predict(X)[0]
    pump_probability = pump_model.predict_proba(X)[0][1]

    current = get_current_readings()

    return {
        "current_level": float(current["level"]),
        "predicted_level_30min": float(predicted_level),
        "anomaly": bool(anomaly_prediction == -1),
        "anomaly_score": float(anomaly_score),
        "pump_soon": bool(pump_prediction == 1),
        "pump_probability": float(pump_probability),
        "prediction_source": "synthetic_training_pipeline",
    }
