# ELYTRA AI — Rebuilt Project

## Run on Windows / VS Code
1. Extract this ZIP and open the `ELYTRA-AI` folder in VS Code.
2. Open a terminal in the project root.
3. Run `.\setup_backend.bat` once (Python 3.11 recommended).
4. In a second terminal run `.\start_backend.bat`.
5. In a third terminal run `cd frontend` then `py -3 -m http.server 5500`.
6. Open http://127.0.0.1:5500.

Keep both servers running. The model requires scikit-learn 1.6.1.

## Loading video
Place your 6-second (or longer) MP4 at exactly:
`frontend/assets/loading-screen.mp4`
The intro has a logo fallback if the MP4 is absent. The intro is shown on page load and is capped at 6 seconds.

## Trip Planner → Prediction
After calculating a route, click **Predict this journey**. The selected route distance and departure time values are transferred into Energy Prediction. The four model inputs are sent to the existing `.pkl` backend.

IMPORTANT: The model's numeric encodings for time/day/duration have not yet been verified against its training notebook. The UI transfers local hour, weekday index and OSRM duration in hours as provisional values and explicitly asks users to verify them. Do not interpret model output as kWh until target units are confirmed.

## Features
- EV database search and filtering (478 entries).
- My Garage with saved database vehicles and manually added vehicles (localStorage).
- Vehicle-specific fallback illustration; no external vehicle photo is claimed.
- Multi-route options from OSRM when available; public endpoint may return only one route.
- Trip Planner route context transferred into the model prediction form.
- Saved prediction history and analytics based only on local records.
- Charging station search through OpenStreetMap Overpass; fields depend on mapped data.
- Printable Journey Report (browser Print → Save as PDF).
- Light/dark theme and backend URL setting.
- Actual-vs-prediction comparison removed throughout the interface.

## Data limitations
- Vehicle capacity is gross capacity where the dataset says so; not usable capacity.
- Manual vehicle records and history are stored locally in this browser only.
- Charging station coverage depends on OpenStreetMap data.
- No fabricated charging connector/power information.
- ML output unit remains unverified; battery percentage calculation is disabled unless backend unit is explicitly `kWh`.
