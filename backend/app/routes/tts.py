
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
from app.services.tts_service import generate_speech
import edge_tts
import os

router = APIRouter()


class TTSRequest(BaseModel):
    text: str
    voice: str


@router.get("/voices")
async def get_voices():
    try:
        voices = await edge_tts.list_voices()

        return [
            {
                "name": voice["ShortName"],
                "gender": voice["Gender"],
                "language": voice["Locale"]
            }
            for voice in voices
            if voice["Locale"].startswith(("en-", "hi-"))
        ]

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/generate")
async def create_speech(request: TTSRequest):
    try:
        if not request.text.strip():
            raise HTTPException(
                status_code=400,
                detail="Text cannot be empty"
            )

        output_file = await generate_speech(
            request.text,
            request.voice
        )

        return FileResponse(
            path=output_file,
            media_type="audio/mpeg",
            filename="speech.mp3"
        )

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
