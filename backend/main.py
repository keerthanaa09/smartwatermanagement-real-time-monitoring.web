from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
from collections import deque
from datetime import datetime, timezone
from threading import Lock
import pandas as pd
import numpy as np
import joblib
import os

from smartwater.features import build_feature_frame, FEATURE_COLUMNS

app = FastAPI(
    title="Smart Water Management API",
    description="AI-powered water monitoring and prediction system",
    version="1.1"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SMARTWATER_DIR = os.path.join(BASE_DIR, "smartwater")
DATA_PATH = os.path.join(SMARTWATER_DIR, "synthetic_smart_water_data.csv")
MODEL_DIR = os.path.join(BASE_DIR, "smartwater", "models")

# The secret must be configured in Render as SENSOR_API_KEY.
SENSOR_API_KEY = os.getenv("SENSOR_API_KEY")

# Render's free service has ephemeral memory. This keeps recent readings
# while the service is running; readings are lost after a restart/sleep.
live_readings = deque(maxlen=500)
readings_lock = Lock()


class SensorReading(BaseModel):
    level: float = Field(ge=0, le=100)
    temperature: float = Field(ge=-40, le=125)
    motor: int = Field(ge=0, le=1)
    timestamp: Optional[str] = None


def load_model(filename):
    path = os.path.join(MODEL_DIR, filename)
    return joblib.load(path)


level_model = load_model("level_forecast_model.pkl")
anomaly_model = load_model("anomaly_detection_model.pkl")
pump_model = load_model("pump_early_warning_model.pkl")


def get_csv_frame():
    return pd.read_csv(DATA_PATH, parse_dates=["timestamp"])


def get_current_readings():
    with readings_lock:
        if live_readings:
            return dict(live_readings[-1])
    df = get_csv_frame()
    latest = df.iloc[-1]
    return {
        "timestamp": str(latest["timestamp"]),
        "level": float(latest["level"]),
        "temperature": float(latest["temp"]),
        "motor": int(latest["motor"]),
        "source": "synthetic_csv",
    }


@app.get("/")
def home():
    with readings_lock:
        count = len(live_readings)
    return {
        "message": "Smart Water Management API is running",
        "live_readings_received": count,
        "sensor_api_key_configured": bool(SENSOR_API_KEY),
    }


@app.post("/api/sensor-data")
def receive_sensor_data(
    reading: SensorReading,
    x_sensor_api_key: Optional[str] = Header(default=None)
):
    if not SENSOR_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="Sensor API key is not configured on the server"
        )
    if x_sensor_api_key != SENSOR_API_KEY:
        raise HTTPException(status_code=401, detail="Invalid sensor API key")

    timestamp = reading.timestamp or datetime.now(timezone.utc).isoformat()
    item = {
        "timestamp": timestamp,
        "level": float(reading.level),
        "temperature": float(reading.temperature),
        "temp": float(reading.temperature),
        "motor": int(reading.motor),
        "source": "hardware",
    }
    with readings_lock:
        live_readings.append(item)

    return {"status": "received", "reading": item}


@app.get("/api/data")
def get_data():
    return get_current_readings()


@app.get("/api/history")
def get_history():
    with readings_lock:
        if live_readings:
            return list(live_readings)[-100:]

    df = get_csv_frame()
    recent = df.tail(100)
    return [
        {
            "timestamp": str(row["timestamp"]),
            "level": float(row["level"]),
            "temp": float(row["temp"]),
            "temperature": float(row["temp"]),
            "motor": int(row["motor"]),
            "source": "synthetic_csv",
        }
        for _, row in recent.iterrows()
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
