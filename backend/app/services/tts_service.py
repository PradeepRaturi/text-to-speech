
import edge_tts
import os

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.dirname(os.path.abspath(__file__))
    )
)

OUTPUT_DIR = os.path.join(BASE_DIR, "generated_audio")

os.makedirs(OUTPUT_DIR, exist_ok=True)


async def generate_speech(text: str, voice: str):
    output_file = os.path.join(OUTPUT_DIR, "speech.mp3")

    communicate = edge_tts.Communicate(
        text=text,
        voice=voice
    )

    await communicate.save(output_file)

    return output_file
