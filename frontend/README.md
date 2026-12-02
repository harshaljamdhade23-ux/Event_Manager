# CampusConnect frontend

React and Vite frontend for the FastAPI backend in `../backend`.

## Run locally

1. Start the API from the `backend` directory:

   ```powershell
   python -m uvicorn app.main:app --reload
   ```

2. Start the frontend from this directory:

   ```powershell
   npm install
   npm run dev
   ```

The frontend uses `http://localhost:8000` by default. To use a different API
address, copy `.env.example` to `.env` and set `VITE_API_URL`.
