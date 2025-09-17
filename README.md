# Patrick ATS

A modular Automated Trading System (ATS) with FastAPI backend, PostgreSQL database, and a customizable dashboard.

## Features
- FastAPI backend (Python)
- Trading engine (Python, extendable)
- PostgreSQL database
- User authentication (planned)
- Strategy engine (planned)
- Notification system (planned)
- React dashboard (planned)
- Redis caching (planned)
- Optional C++ optimization (planned)

## Getting Started

1. Clone the repo
2. Set up PostgreSQL and create a database (e.g., ats_db)
3. Copy `backend/.env.example` to `backend/.env` and update credentials
4. Install backend dependencies:
   ```bash
   cd backend
   pip install -r requirements.txt
   ```
5. Run the backend:
   ```bash
   uvicorn main:app --reload
   ```
6. (Optional) Set up frontend and other services as you expand

## Database
See `database/init.sql` for schema setup.

## License
MIT
