# Algorithmic Trading System (ATS)

An experimental algorithmic-trading workspace containing a Python backend, frontend views, signal research, and strategy/backtesting code.

## Important notice

This project is for research and education. It is not financial advice, and no strategy is guaranteed to make a profit. Use paper trading and independent validation before connecting any execution component to a live account.

## Structure

- `backend/` - Python API and application services
- `frontend/` - JavaScript interface
- `library/` - signal and library examples
- `mock_data/` - sample development data
- `trading_engeen/` - strategy and backtesting experiments

## Local setup

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Review the source and environment example before starting services. Never commit credentials, broker keys, or production endpoints.

## Research standards

Record data sources, time ranges, transaction costs, slippage assumptions, and out-of-sample results for any strategy evaluation. Avoid look-ahead bias and survivorship bias.

## Responsible use

Only connect to markets and accounts that you own or are explicitly authorized to operate.
