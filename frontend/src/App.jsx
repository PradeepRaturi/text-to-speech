
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [voices, setVoices] = useState([])
  const [language, setLanguage] = useState('en')
  const [gender, setGender] = useState('Female')
  const [voice, setVoice] = useState('en-US-AriaNeural')
  const [audioUrl, setAudioUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/tts/voices')
      .then(res => {
        if (!res.ok) throw new Error('Voice loading failed')
        return res.json()
      })
      .then(data => setVoices(data))
      .catch(() => setError('Cannot connect to backend. Start FastAPI first.'))
  }, [])

  const filteredVoices = voices.filter(v =>
    v.language.startsWith(language === 'hi' ? 'hi-' : 'en-') &&
    v.gender === gender
  )

  const generateSpeech = async () => {
    if (!text.trim()) {
      setError('Please enter some text first.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/tts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice })
      })

      if (!response.ok) throw new Error('Speech generation failed')

      const blob = await response.blob()
      if (audioUrl) URL.revokeObjectURL(audioUrl)

      setAudioUrl(URL.createObjectURL(blob))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2><span>AI</span> VOICE STUDIO</h2>
        <div className="status">● SYSTEM ONLINE</div>
      </nav>

      <main className="container">
        <p className="tagline">NEXT GENERATION AI AUDIO</p>

        <h1>Turn Your Text Into <span>Natural Speech.</span></h1>

        <p className="subtitle">
          Create realistic AI voices with advanced text-to-speech technology.
        </p>

        <div className="studio">
          <div className="section-title">
            <h3>CREATE YOUR AUDIO</h3>
            <span>AI STUDIO</span>
          </div>

          <label>YOUR TEXT</label>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Type something you want your AI voice to speak..."
          />

          <div className="controls">
            <div>
              <label>LANGUAGE</label>
              <select
                value={language}
                onChange={e => {
                  setLanguage(e.target.value)
                  setVoice('')
                }}
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
              </select>
            </div>

            <div>
              <label>GENDER</label>
              <select
                value={gender}
                onChange={e => {
                  setGender(e.target.value)
                  setVoice('')
                }}
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: '22px' }}>
            <label>AI VOICE</label>
            <select
              value={voice}
              onChange={e => setVoice(e.target.value)}
            >
              <option value="">Select a voice</option>
              {filteredVoices.map(v => (
                <option key={v.name} value={v.name}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          <button
            className="generate"
            onClick={generateSpeech}
            disabled={loading || !voice}
          >
            {loading ? 'GENERATING...' : '✦ GENERATE SPEECH'}
          </button>

          {error && <p style={{ color: '#ff7777', marginTop: '15px' }}>{error}</p>}

          {audioUrl && (
            <div style={{ marginTop: '25px' }}>
              <label>YOUR GENERATED AUDIO</label>
              <audio controls src={audioUrl} style={{ width: '100%' }} />
              <a
                href={audioUrl}
                download="speech.mp3"
                style={{ color: '#9dffb2', display: 'inline-block', marginTop: '15px' }}
              >
                Download MP3
              </a>
            </div>
          )}

          <p className="footer-text">POWERED BY AI VOICE TECHNOLOGY</p>
        </div>
      </main>
    </div>
  )
}

export default App
