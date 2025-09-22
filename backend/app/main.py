# FastAPI backend for single-user ATS
from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, Form
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import os
from . import auth, signals, library, reports

app = FastAPI()

# Allow frontend dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/ping")
def ping():
    return {"status": "ok"}

# Auth (simple, single user)
@app.post("/api/login")
def login(password: str = Form(...)):
    if not auth.check_password(password):
        raise HTTPException(status_code=401, detail="Invalid password")
    return {"success": True}

# Signals
@app.get("/api/signals")
def get_signals(symbol: str, timeframe: str):
    return signals.get_signal(symbol, timeframe)

# Library
@app.post("/api/library/upload")
def upload_file(file: UploadFile = File(...)):
    return library.save_file(file)

@app.get("/api/library/list")
def list_files():
    return library.list_files()

@app.get("/api/library/file/{file_id}")
def get_file(file_id: int):
    path = library.get_file_path(file_id)
    return FileResponse(path)

# Reports
@app.get("/api/reports")
def get_reports():
    return reports.list_reports()

@app.get("/api/reports/{report_id}")
def get_report(report_id: int):
    return reports.get_report(report_id)
