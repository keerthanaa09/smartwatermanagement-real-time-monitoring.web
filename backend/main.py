from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import pandas as pd
import numpy as np
import joblib
import os

from smartwater.features import build_feature_frame, FEATURE_COLUMNS


app = FastAPI(
    title="Smart Water Management API",
    description="AI-powered water monitoring and prediction system",
    version="1.0"
)


# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SMARTWATER_DIR = os.path.join(BASE_DIR, "smartwater")

DATA_PATH = os.path.join(
    SMARTWATER_DIR,
    "synthetic_smart_water_data.csv"
)

MODEL_DIR = os.path.join(
    SMARTWATER_DIR,
    "models"
)


# Load existing ML models
level_model = joblib.load(
    os.path.join(
        MODEL_DIR,
        "level_forecast_model.pkl"
    )
)

anomaly_model = joblib.load(
    os.path.join(
        MODEL_DIR,
        "anomaly_detection_model.pkl"
    )
)

pump_model = joblib.load(
    os.path.join(
        MODEL_DIR,
        "pump_early_warning_model.pkl"
    )
)


@app.get("/")
def home():
    return {
        "message": "Smart Water Management API is running"
    }


@app.get("/api/data")
def get_data():

    df = pd.read_csv(
        DATA_PATH,
        parse_dates=["timestamp"]
    )

    latest = df.iloc[-1]

    return {
        "timestamp": str(latest["timestamp"]),
        "level": float(latest["level"]),
        "temperature": float(latest["temp"]),
        "motor": int(latest["motor"])
    }


@app.get("/api/history")
def get_history():

    df = pd.read_csv(
        DATA_PATH,
        parse_dates=["timestamp"]
    )

    # Last 100 readings
    recent = df.tail(100)

    return recent[
        ["timestamp", "level", "temp", "motor"]
    ].to_dict(orient="records")


@app.get("/api/predict")
def predict():

    df = build_feature_frame(DATA_PATH)

    latest = df.iloc[-1:]

    X = latest[FEATURE_COLUMNS]

    # Water level prediction
    predicted_level = level_model.predict(X)[0]

    # Anomaly detection
    anomaly_prediction = anomaly_model.predict(
        latest[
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
    )[0]

    anomaly_score = -anomaly_model.score_samples(
        latest[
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
    )[0]

    # Pump early warning
    pump_prediction = pump_model.predict(X)[0]

    pump_probability = pump_model.predict_proba(X)[0][1]

    return {
        "current_level": float(latest["level"].iloc[0]),
        "predicted_level_30min": float(predicted_level),

        "anomaly": bool(anomaly_prediction == -1),

        "anomaly_score": float(anomaly_score),

        "pump_soon": bool(pump_prediction == 1),

        "pump_probability": float(pump_probability)
    }