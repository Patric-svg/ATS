# FastAPI backend for Patrick ATS

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import psycopg2

app = FastAPI()

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection (PostgreSQL)
DB_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/ats_db")

def get_db_conn():
    return psycopg2.connect(DB_URL)

# Example Pydantic model
class Trade(BaseModel):
    symbol: str
    action: str
    quantity: int

@app.get("/")
def root():
    return {"message": "Patrick ATS FastAPI backend running!"}

@app.post("/trade")
def place_trade(trade: Trade):
    # Placeholder: Insert trade into DB
    try:
        conn = get_db_conn()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO trades (symbol, action, quantity) VALUES (%s, %s, %s)",
            (trade.symbol, trade.action, trade.quantity)
        )
        conn.commit()
        cur.close()
        conn.close()
        return {"status": "success", "trade": trade.dict()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
