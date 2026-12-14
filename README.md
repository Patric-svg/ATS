# 🤖 Algorithmic Trading System (ATS)

<div align="center">

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)
![Webpack](https://img.shields.io/badge/Webpack-8DD6F9?logo=webpack&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)

</div>

An experimental algorithmic-trading workspace containing a Python backend, frontend views, signal research, and strategy/backtesting code.

## Important notice

This project is for research and education. It is not financial advice, and no strategy is guaranteed to make a profit. Use paper trading and independent validation before connecting any execution component to a live account.

## Structure

- `backend/` - Python API and application services
- `frontend/` - JavaScript interface
- `library/` - signal and library examples
- `mock_data/` - sample development data
- `trading_engeen/` - strategy and backtesting experiments

## 🧩 Architecture

```mermaid
flowchart LR
    UI["frontend/<br/>React + Bootstrap (webpack)"] -- "HTTP JSON" --> API["backend/main.py<br/>FastAPI"]
    API -- "psycopg2" --> DB[(PostgreSQL<br/>ats_db)]
    LIB["library/<br/>signal examples"] -.-> ENG["trading_engeen/<br/>strategies & backtests"]
    MOCK["mock_data/"] -.-> ENG
    ENG -.-> API
```

## 🚀 Local setup

**Prerequisites:** Python 3.10+, Node.js 18+, and PostgreSQL 14+ (local or Docker).

### 1. Database

```bash
# Option A: Docker
docker run --name ats-db -e POSTGRES_USER=user -e POSTGRES_PASSWORD=password -e POSTGRES_DB=ats_db -p 5432:5432 -d postgres:16
# Option B: existing PostgreSQL
createdb ats_db
```

### 2. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt psycopg2-binary
cp .env.example .env               # then set DATABASE_URL
uvicorn main:app --reload --port 8000
```

Check it at http://localhost:8000 and the interactive API docs at http://localhost:8000/docs.

| Endpoint | Purpose |
|---|---|
| `GET /` | Health / welcome message |
| `POST /trade` | Submit a trade: `{"symbol": "EURUSD", "action": "buy", "quantity": 1}` |

### 3. Frontend (React)

```bash
cd frontend
npm install
npm start                          # webpack dev server, opens the browser
```

Production build: `npm run build`.

## 🛠️ Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `ModuleNotFoundError: No module named 'psycopg2'` | `psycopg2` is imported but not listed in `requirements.txt` | `pip install psycopg2-binary` (and add it to `requirements.txt`) |
| `psycopg2.OperationalError: connection refused` | PostgreSQL not running or wrong `DATABASE_URL` | Start the database and check host, port, user and password in `.env` |
| `uvicorn: command not found` | Virtual environment not activated | Activate `.venv` and reinstall requirements |
| `docker compose up` does nothing / errors | `docker-compose.yml` is currently empty | Use the manual steps above until the compose file is written |
| Frontend can't reach the API | Backend not running on port 8000 | Start `uvicorn` first; check the URL the frontend calls |
| `npm start` fails with webpack errors | Dependencies missing or Node too old | Delete `node_modules`, run `npm install`, use Node 18+ |
| Port already in use | Another process on 8000 / 8080 | Stop it or start on another port (`--port 8001`) |

## Research standards

Record data sources, time ranges, transaction costs, slippage assumptions, and out-of-sample results for any strategy evaluation. Avoid look-ahead bias and survivorship bias.

## Responsible use

Only connect to markets and accounts that you own or are explicitly authorized to operate.
