from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict
from urllib.request import Request, urlopen
from urllib.parse import quote
from urllib.error import URLError, HTTPError
import json
import os

from predict import predict_energy, load_model

app = FastAPI(
    title="ELYTRA AI API",
    description="Backend API for ELYTRA AI energy prediction.",
    version="1.0.0",
)

# Allow the production frontend, Vercel preview deployments, and local development.
origins_env = os.getenv(
    "FRONTEND_ORIGINS",
    "https://elytra-ai-ristie.vercel.app,http://localhost:5500,http://127.0.0.1:5500",
)
origins = [origin.strip().rstrip("/") for origin in origins_env.split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class PredictionRequest(BaseModel):
    features: Dict[str, float]


@app.get("/")
def home():
    return {"message": "Welcome to ELYTRA AI API", "status": "running"}


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ELYTRA AI Backend"}


@app.get("/api/geocode")
def geocode(q: str):
    """Proxy Photon geocoding through this API to avoid browser CORS errors."""
    query = q.strip()
    if not query:
        raise HTTPException(status_code=400, detail="Location query is required.")

    url = f"https://photon.komoot.io/api/?limit=1&q={quote(query)}"
    request = Request(
        url,
        headers={
            "User-Agent": "ELYTRA-AI/1.0 (trip planner)",
            "Accept": "application/json",
        },
    )

    try:
        with urlopen(request, timeout=15) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        raise HTTPException(
            status_code=502,
            detail=f"Photon returned HTTP {error.code}.",
        ) from error
    except (URLError, TimeoutError, OSError) as error:
        raise HTTPException(
            status_code=502,
            detail=f"Location service is temporarily unavailable: {error}",
        ) from error
    except json.JSONDecodeError as error:
        raise HTTPException(
            status_code=502,
            detail="Location service returned invalid JSON.",
        ) from error


@app.get("/api/chargers")
def chargers(lat: float, lon: float):
    """Proxy OpenStreetMap Overpass requests through the backend."""
    if not (-90 <= lat <= 90) or not (-180 <= lon <= 180):
        raise HTTPException(status_code=400, detail="Invalid latitude or longitude.")

    query = (
        "[out:json][timeout:25];"
        f"(node[amenity=charging_station](around:15000,{lat},{lon});"
        f"way[amenity=charging_station](around:15000,{lat},{lon});"
        f"relation[amenity=charging_station](around:15000,{lat},{lon}););"
        "out center tags;"
    )
    from urllib.parse import urlencode
    request = Request(
        "https://overpass-api.de/api/interpreter",
        data=urlencode({"data": query}).encode("utf-8"),
        headers={
            "User-Agent": "ELYTRA-AI/1.0 (charging station finder)",
            "Accept": "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=35) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        raise HTTPException(
            status_code=502,
            detail=f"OpenStreetMap Overpass returned HTTP {error.code}.",
        ) from error
    except (URLError, TimeoutError, OSError) as error:
        raise HTTPException(
            status_code=502,
            detail=f"Charging station service is temporarily unavailable: {error}",
        ) from error
    except json.JSONDecodeError as error:
        raise HTTPException(
            status_code=502,
            detail="Charging station service returned invalid JSON.",
        ) from error


@app.get("/api/model-status")
def model_status():
    try:
        load_model()
        return {
            "status": "loaded",
            "model": "Random Forest Regressor",
            "features": [
                "Trip Distance",
                "Time of Day",
                "Day of the Week",
                "Trip Time Length",
            ],
        }
    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"Model belum dapat dimuat: {type(error).__name__}: {error}",
        )


@app.post("/api/predict")
def predict(request: PredictionRequest):
    try:
        result = predict_energy(request.features)
        return {
            "success": True,
            "model": "Random Forest Regressor",
            "prediction": result,
            "target": "Trip Energy Consumption",
            "unit": "dataset_unit_unverified",
        }
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))
    except FileNotFoundError as error:
        raise HTTPException(status_code=503, detail=str(error))
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Terjadi kesalahan saat prediksi: {type(error).__name__}: {error}",
        )
