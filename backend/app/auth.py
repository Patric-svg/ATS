# Simple single-user auth
import os

def check_password(password: str) -> bool:
    # For demo: password is set in .env or defaults to 'patrick'
    return password == os.getenv('ATS_PASSWORD', 'patrick')
