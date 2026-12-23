# 💚 Text To Speech AI — Voice Studio

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=27&duration=3000&pause=1000&color=70FF9B&center=true&vCenter=true&width=650&lines=Welcome+to+AI+Voice+Studio;Turn+Your+Text+Into+Natural+Speech;Powered+by+AI+Voice+Technology" alt="Animated typing banner" />

### ✨ Give Your Words a Voice!

An AI-powered Text-to-Speech web application that converts written text into realistic speech using Microsoft Edge Neural Voices.

[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/PradeepRaturi/text-to-speech)
[![Python](https://img.shields.io/badge/Python-FastAPI-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![License](https://img.shields.io/badge/Status-Development-70FF9B?style=for-the-badge)](#)

</div>

---

## 🚀 About The Project

**Text To Speech AI** is a modern web application designed to transform text into spoken audio.

Users can enter text, select their preferred language and voice, generate speech, listen to the audio, and download it as an MP3 file.

The project combines a React frontend with a Python FastAPI backend and Microsoft Edge Neural Text-to-Speech technology.

## ✨ Features

- 🎙️ Convert text into speech.
- 🇮🇳 Hindi and English voice support.
- 👨 Male and female voice selection.
- 🧠 Neural AI voices.
- ▶️ Listen to generated audio.
- 📥 Download speech as MP3.
- ⚡ FastAPI-powered backend.
- 💻 Modern dark emerald-green user interface.
- ✨ Animated UI elements and glowing effects.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API |
| Edge-TTS | Text-to-Speech engine |
| React.js | Frontend |
| Vite | Frontend development |
| JavaScript | Frontend logic |
| CSS3 | UI and animations |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
Text-To-Speech-AI/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/
│   │   │   └── tts.py
│   │   └── services/
│   │       └── tts_service.py
│   │
│   ├── generated_audio/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/PradeepRaturi/text-to-speech.git

cd text-to-speech
```

### 2. Setup Backend

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
pip install edge-tts
```

Start the backend:

```bash
python -m uvicorn app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

API Documentation:

`http://127.0.0.1:8000/docs`

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Open in browser:

`http://localhost:5173`

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend status |
| GET | `/api/health` | Health check |
| GET | `/api/tts/voices` | Get available voices |
| POST | `/api/tts/generate` | Generate speech |

## 🎧 How It Works

```text
       USER INPUT
           |
           ▼
    SELECT LANGUAGE
           |
           ▼
      SELECT VOICE
           |
           ▼
     REACT FRONTEND
           |
           ▼
      FASTAPI BACKEND
           |
           ▼
       EDGE-TTS
           |
           ▼
      GENERATE MP3
           |
           ▼
    PLAY OR DOWNLOAD
```

## 🌟 Future Improvements

- [ ] More natural voice styles and expressions.
- [ ] Speech speed and pitch controls.
- [ ] More language support.
- [ ] User authentication.
- [ ] Audio history and saved files.
- [ ] Cloud deployment.
- [ ] Advanced voice customization.

## 👨‍💻 Developer

**Pradeep Raturi**

💻 Interested in Python, Artificial Intelligence, Machine Learning and Generative AI.

🔗 GitHub: [@PradeepRaturi](https://github.com/PradeepRaturi)

---

<div align="center">

### 💚 Made with passion, Python & AI

**Turning Words Into Voices, One Sentence at a Time.**

⭐ If you like this project, consider giving it a star!

<img src="https://img.shields.io/badge/AI-Voice%20Studio-70FF9B?style=for-the-badge&logo=audio-technica&logoColor=black" />

</div>
