
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.tts import router as tts_router

app = FastAPI(
    title="Text To Speech AI",
    description="Advanced AI Text to Speech Application",
    version="1.0.0"
)

# Allow React frontend to connect with FastAPI backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# TTS API routes
app.include_router(
    tts_router,
    prefix="/api/tts",
    tags=["Text To Speech"]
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
