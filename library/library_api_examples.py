# FastAPI example endpoints for Library and Signal Report
from fastapi import FastAPI, Query
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

app = FastAPI()

# --- Models ---
class LibraryFile(BaseModel):
    id: int
    title: str
    tags: List[str]
    author: Optional[str]
    date: datetime
    type: str  # pdf, image, video
    thumbnail_url: Optional[str]
    extracted_text: Optional[str]

class SignalReport(BaseModel):
    id: int
    symbol: str
    timeframe: str
    triggered_at: datetime
    reason: str
    order_suggestion: dict
    library_references: List[dict]  # [{file_id, page/timecode, snippet, link}]

# --- Endpoints ---
@app.get("/api/library/search", response_model=List[LibraryFile])
def search_library(
    keyword: Optional[str] = Query(None),
    tag: Optional[str] = Query(None),
    file_type: Optional[str] = Query(None),
    date_from: Optional[datetime] = Query(None),
    date_to: Optional[datetime] = Query(None)
):
    # Dummy data for example
    return [
        LibraryFile(id=1, title="Order Flow Basics", tags=["orderflow", "education"], author="Jane Doe", date=datetime(2024,1,1), type="pdf", thumbnail_url="/thumbs/1.png"),
        LibraryFile(id=2, title="Breakout Example", tags=["breakout", "BTCUSDT"], author="John Smith", date=datetime(2024,2,1), type="image", thumbnail_url="/thumbs/2.png"),
    ]

@app.get("/api/signal_report/{report_id}", response_model=SignalReport)
def get_signal_report(report_id: int):
    # Dummy data for example
    return SignalReport(
        id=report_id,
        symbol="BTCUSDT",
        timeframe="1h",
        triggered_at=datetime.now(),
        reason="Breakout at resistance zone detected (rules: close > prev high, volume spike)",
        order_suggestion={"entry": 43000, "limit": 43100, "sl": 42800, "tp": 43500},
        library_references=[
            {"file_id": 1, "page": 3, "snippet": "See orderflow imbalance on page 3", "link": "/library/1?page=3"},
            {"file_id": 2, "timecode": "00:01:23", "snippet": "Breakout visual example", "link": "/library/2?time=83"}
        ]
    )
