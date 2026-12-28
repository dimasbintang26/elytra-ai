from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict
import os

from predict import predict_energy, load_model

app = FastAPI(title="ELYTRA AI API", description="Backend API for ELYTRA AI energy prediction.", version="1.0.0")

origins_env = os.getenv("FRONTEND_ORIGINS", "http://localhost:5500,http://127.0.0.1:5500")
origins = [origin.strip() for origin in origins_env.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)

class PredictionRequest(BaseModel):
    features: Dict[str, float]

@app.get("/")
def home():
    return {"message": "Welcome to ELYTRA AI API", "status": "running"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ELYTRA AI Backend"}

@app.get("/api/model-status")
def model_status():
    try:
        load_model()
        return {
            "status": "loaded",
            "model": "Random Forest Regressor",
            "features": ["Trip Distance", "Time of Day", "Day of the Week", "Trip Time Length"]
        }
    except Exception as error:
        raise HTTPException(status_code=503, detail=f"Model belum dapat dimuat: {type(error).__name__}: {error}")

@app.post("/api/predict")
def predict(request: PredictionRequest):
    try:
        result = predict_energy(request.features)
        return {
            "success": True,
            "model": "Random Forest Regressor",
            "prediction": result,
            "target": "Trip Energy Consumption",
            "unit": "dataset_unit_unverified"
        }
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))
    except FileNotFoundError as error:
        raise HTTPException(status_code=503, detail=str(error))
    except Exception as error:
        raise HTTPException(status_code=500, detail=f"Terjadi kesalahan saat prediksi: {type(error).__name__}: {error}")
