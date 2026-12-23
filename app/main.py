
from fastapi import FastAPI

app = FastAPI(
    title="Text To Speech AI",
    description="Advanced AI Text to Speech Application",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to Text To Speech AI",
        "status": "Running"
    }

@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "backend": "FastAPI"
    }
