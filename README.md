# Suppliers Management

A minimal FastAPI + React project for tracking supplier/client purchases, sales, and payments.

## Structure

- `backend/`: FastAPI backend with SQLite persistence
- `frontend/`: React frontend using Vite

## Backend setup

1. Create a Python environment and install dependencies:
   ```powershell
   cd backend
   python -m pip install -r requirements.txt
   ```
2. Start the API server:
   ```powershell
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## Frontend setup

1. Install dependencies:
   ```powershell
   cd frontend
   npm install
   ```
2. Start the React app:
   ```powershell
   npm run dev
   ```

## Default usage

- Login via `POST /token` after creating a user with `POST /users/`
- Clients are available at `GET /clients/`
- Individual client summary at `GET /clients/{client_id}`
- Import Excel data via `POST /import-excel/` with a server file path
