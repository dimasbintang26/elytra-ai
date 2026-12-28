# ELYTRA AI Backend

FastAPI backend untuk model prediksi energi ELYTRA AI.

- Python 3.11 disarankan.
- scikit-learn **1.6.1 wajib** karena file model dibuat dengan versi tersebut.
- Model berada di `models/ev_energy_model.pkl`.

Jalankan dari folder backend:

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app:app --reload --host 127.0.0.1 --port 8000
```

Tes `http://127.0.0.1:8000/health`, `http://127.0.0.1:8000/api/model-status`, dan `http://127.0.0.1:8000/docs`.

Endpoint prediksi: `POST /api/predict` dengan body `{"features":{"Trip Distance":25,"Time of Day":0,"Day of the Week":0,"Trip Time Length":1}}`. Angka hanya contoh format JSON, bukan encoding yang sudah tervalidasi. Encoding waktu, hari, durasi, dan unit target harus dicocokkan dengan notebook/dataset training. Output tetap diberi label `dataset_unit_unverified` sampai unit target diketahui.

CORS default mengizinkan `localhost:5500` dan `127.0.0.1:5500`. Untuk deploy, atur `FRONTEND_ORIGINS` ke URL frontend.
