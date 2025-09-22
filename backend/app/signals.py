# Signal API logic
from trading_engeen.strategy import generate_signal

def get_signal(symbol: str, timeframe: str):
    try:
        return generate_signal(symbol, timeframe)
    except Exception as e:
        return {"error": str(e)}
