import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const fmt = (s) => {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${String(sec).padStart(2, '0')}`
}

const AudioPlayer = ({ config }) => {
  const audioRef   = useRef(null)
  const [playing, setPlaying]     = useState(false)
  const [progress, setProgress]   = useState(0)
  const [duration, setDuration]   = useState(0)
  const [current,  setCurrent]    = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => { setCurrent(audio.currentTime); setProgress((audio.currentTime / audio.duration) * 100 || 0) }
    const onLoad = () => setDuration(audio.duration)
    const onEnd  = () => { setPlaying(false); setProgress(0); setCurrent(0) }
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onLoad)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onLoad)
      audio.removeEventListener('ended', onEnd)
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) { audio.pause(); setPlaying(false) }
    else         { audio.play().catch(() => {}); setPlaying(true) }
  }

  const seek = (e) => {
    const audio = audioRef.current
    if (!audio) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct  = (e.clientX - rect.left) / rect.width
    audio.currentTime = pct * audio.duration
  }

  const hasCover = config.cover && config.cover !== '/images/audio-cover.jpg'

  return (
    <section className="audio-section">
      <motion.h2
        style={{ fontFamily: 'Playfair Display, serif', color: 'var(--rose)', fontSize: 'clamp(1.5rem,4vw,2.5rem)', marginBottom: '2rem' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        🎵 Nossa Música
      </motion.h2>

      <motion.div
        className="audio-player"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Cover */}
        <motion.div
          className="audio-cover-wrapper"
          animate={{ rotate: playing ? 360 : 0 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
          style={{ animationPlayState: playing ? 'running' : 'paused' }}
        >
          <div className="audio-vinyl-ring" />
          {hasCover
            ? <img className="audio-cover" src={config.cover} alt="Capa" />
            : <div className="audio-cover-placeholder">🎵</div>
          }
        </motion.div>

        {/* Info */}
        <p className="audio-song-title">{config.title}</p>
        <p className="audio-artist">{config.artist}</p>

        {config.enabled ? (
          <>
            <audio ref={audioRef} src={config.src} preload="metadata" />

            {/* Progress */}
            <div className="audio-progress-bar" onClick={seek}>
              <div className="audio-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="audio-times">
              <span>{fmt(current)}</span>
              <span>{duration ? fmt(duration) : '--:--'}</span>
            </div>

            {/* Controls */}
            <div className="audio-controls">
              <button className="audio-play-btn" onClick={toggle} aria-label={playing ? 'Pausar' : 'Tocar'}>
                {playing ? '⏸' : '▶'}
              </button>
            </div>
          </>
        ) : (
          <p className="audio-disabled-msg">
            Adicione o arquivo de música em <code>public/audio/nossa-musica.mp3</code> e mude <code>"enabled": true</code> no data.json ♫
          </p>
        )}
      </motion.div>
    </section>
  )
}

export default AudioPlayer
