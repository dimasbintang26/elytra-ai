
from pathlib import Path
from functools import lru_cache
import os
import math
import joblib
import pandas as pd
import sklearn
from huggingface_hub import hf_hub_download

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = Path(
    os.getenv(
        "MODEL_PATH",
        str(BASE_DIR / "models" / "ev_energy_model.pkl")
    )
)

MODEL_REPO = "dimasbintang2603/elytra-ai-model"
MODEL_FILENAME = "ev_energy_model.pkl"

FEATURES = [
    "Trip Distance",
    "Time of Day",
    "Day of the Week",
    "Trip Time Length",
]


def get_model_path():
    # Gunakan model lokal jika tersedia.
    if MODEL_PATH.exists():
        return MODEL_PATH

    # Jika tidak ada, unduh dari Hugging Face.
    try:
        downloaded_path = hf_hub_download(
            repo_id=MODEL_REPO,
            filename=MODEL_FILENAME,
            repo_type="model",
            cache_dir="/tmp/elytra-ai-hf-cache",
        )
        return Path(downloaded_path)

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

    # Muat model.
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
