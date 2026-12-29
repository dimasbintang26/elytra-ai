
from pathlib import Path
from functools import lru_cache
import os
import math
import joblib
import pandas as pd
import sklearn
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = Path(
    os.getenv(
        "MODEL_PATH",
        str(BASE_DIR / "models" / "ev_energy_model.pkl")
    )
)

MODEL_URL = (
    "https://huggingface.co/dimasbintang2603/"
    "elytra-ai-model/resolve/main/ev_energy_model.pkl"
)

TEMP_MODEL_PATH = Path("/tmp/ev_energy_model.pkl")

FEATURES = [
    "Trip Distance",
    "Time of Day",
    "Day of the Week",
    "Trip Time Length",
]


def get_model_path():
    # Prioritaskan model lokal jika tersedia.
    if MODEL_PATH.exists():
        return MODEL_PATH

    # Gunakan file yang sudah pernah diunduh.
    if TEMP_MODEL_PATH.exists():
        return TEMP_MODEL_PATH

    # Unduh model langsung ke /tmp.
    try:
        request = Request(
            MODEL_URL,
            headers={
                "User-Agent": "ELYTRA-AI/1.0",
                "Accept": "application/octet-stream",
            },
        )

        temp_download = TEMP_MODEL_PATH.with_suffix(".part")

        with urlopen(request, timeout=180) as response:
            with open(temp_download, "wb") as file:
                while True:
                    chunk = response.read(1024 * 1024)
                    if not chunk:
                        break
                    file.write(chunk)

        temp_download.replace(TEMP_MODEL_PATH)

        return TEMP_MODEL_PATH

    except Exception as error:
        raise RuntimeError(
            f"Gagal mengunduh model dari Hugging Face: {error}"
        ) from error


@lru_cache(maxsize=1)
def load_model():
    if sklearn.__version__ != "1.6.1":
        raise RuntimeError(
            f"Versi scikit-learn harus 1.6.1; "
            f"versi aktif: {sklearn.__version__}"
        )

    model_path = get_model_path()

    if not model_path.exists():
        raise FileNotFoundError(
            f"Model tidak ditemukan: {model_path}"
        )

    model = joblib.load(model_path)

    model_features = getattr(
        model,
        "feature_names_in_",
        None
    )

    if (
        model_features is not None
        and list(model_features) != FEATURES
    ):
        raise ValueError(
            f"Fitur/urutan model tidak sesuai. "
            f"Model: {list(model_features)}; API: {FEATURES}"
        )

    return model


def predict_energy(input_features: dict) -> float:
    missing = [
        feature
        for feature in FEATURES
        if feature not in input_features
    ]

    if missing:
        raise ValueError(
            f"Fitur berikut belum diisi: {missing}"
        )

    extra = [
        feature
        for feature in input_features
        if feature not in FEATURES
    ]

    if extra:
        raise ValueError(
            f"Fitur tidak dikenal: {extra}"
        )

    clean = {}

    for feature in FEATURES:
        try:
            value = float(input_features[feature])
        except (TypeError, ValueError):
            raise ValueError(
                f"{feature} harus berupa angka."
            )

        if not math.isfinite(value):
            raise ValueError(
                f"{feature} harus berupa angka yang valid."
            )

        clean[feature] = value

    model = load_model()

    frame = pd.DataFrame(
        [clean],
        columns=FEATURES
    )

    result = float(model.predict(frame)[0])

    if not math.isfinite(result):
        raise ValueError(
            "Model menghasilkan prediksi yang tidak valid."
        )

    return result
