# strategy.py
# Mock strategy functions for signal generation
import random
from datetime import datetime

def generate_signal(symbol="XAUUSD", timeframe="1h"):
    """
    Simulate a trading signal for a given symbol and timeframe.
    Only supports: XAUUSD, GBPJPY, USDJPY, CHFJPY
    """
    allowed = ["XAUUSD", "GBPJPY", "USDJPY", "CHFJPY"]
    if symbol not in allowed:
        raise ValueError(f"Symbol {symbol} not supported. Choose from {allowed}")
    signals = {
        "XAUUSD": [
            {
                "symbol": "XAUUSD",
                "timeframe": timeframe,
                "type": "Breakout",
                "reason": "Gold broke above resistance at 1920",
                "suggestion": {"entry": 1922, "limit": 1925, "sl": 1915, "tp": 1940},
                "timestamp": datetime.now().isoformat(),
            },
            {
                "symbol": "XAUUSD",
                "timeframe": timeframe,
                "type": "Pin Bar",
                "reason": "Pin Bar at support 1900",
                "suggestion": {"entry": 1902, "limit": 1905, "sl": 1895, "tp": 1920},
                "timestamp": datetime.now().isoformat(),
            },
        ],
        "GBPJPY": [
            {
                "symbol": "GBPJPY",
                "timeframe": timeframe,
                "type": "Bullish Engulfing",
                "reason": "Bullish Engulfing at demand zone 180.00",
                "suggestion": {"entry": 180.20, "limit": 180.50, "sl": 179.80, "tp": 181.50},
                "timestamp": datetime.now().isoformat(),
            },
            {
                "symbol": "GBPJPY",
                "timeframe": timeframe,
                "type": "Breakout",
                "reason": "Breakout above 181.00",
                "suggestion": {"entry": 181.10, "limit": 181.40, "sl": 180.80, "tp": 182.50},
                "timestamp": datetime.now().isoformat(),
            },
        ],
        "USDJPY": [
            {
                "symbol": "USDJPY",
                "timeframe": timeframe,
                "type": "Doji",
                "reason": "Doji at resistance 150.00",
                "suggestion": {"entry": 149.90, "limit": 150.10, "sl": 149.60, "tp": 150.80},
                "timestamp": datetime.now().isoformat(),
            },
            {
                "symbol": "USDJPY",
                "timeframe": timeframe,
                "type": "Breakout",
                "reason": "Breakout below 149.00",
                "suggestion": {"entry": 148.90, "limit": 149.10, "sl": 149.30, "tp": 148.20},
                "timestamp": datetime.now().isoformat(),
            },
        ],
        "CHFJPY": [
            {
                "symbol": "CHFJPY",
                "timeframe": timeframe,
                "type": "Bearish Engulfing",
                "reason": "Bearish Engulfing at supply zone 165.00",
                "suggestion": {"entry": 164.80, "limit": 164.50, "sl": 165.20, "tp": 163.80},
                "timestamp": datetime.now().isoformat(),
            },
            {
                "symbol": "CHFJPY",
                "timeframe": timeframe,
                "type": "Breakout",
                "reason": "Breakout above 165.50",
                "suggestion": {"entry": 165.60, "limit": 165.90, "sl": 165.20, "tp": 166.80},
                "timestamp": datetime.now().isoformat(),
            },
        ],
    }
    return random.choice(signals[symbol])
