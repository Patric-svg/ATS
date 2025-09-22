# Reports logic (mock for now)
mock_reports = [
    {"id": 1, "symbol": "XAUUSD", "timeframe": "1h", "type": "Breakout", "date": "2025-09-17", "reason": "Breakout at resistance", "orders": {"entry": 1922, "limit": 1925, "sl": 1915, "tp": 1940}, "refs": [{"type": "pdf", "title": "Breakout Guide", "page": 3}]},
    {"id": 2, "symbol": "GBPJPY", "timeframe": "4h", "type": "Pin Bar", "date": "2025-09-16", "reason": "Pin Bar at S/R", "orders": {"entry": 180.2, "limit": 180.5, "sl": 179.8, "tp": 181.5}, "refs": [{"type": "video", "title": "Pin Bar Example", "time": "00:01:23"}]},
]

def list_reports():
    return mock_reports

def get_report(report_id: int):
    for r in mock_reports:
        if r["id"] == report_id:
            return r
    return {"error": "Not found"}
