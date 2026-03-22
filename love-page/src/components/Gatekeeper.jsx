import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Floating Hearts Background ──────────────────────────────
const hearts = ['❤️', '💕', '💗', '💖', '🩷']
const FloatingHearts = () => (
  <div className="hearts-bg">
    {Array.from({ length: 12 }).map((_, i) => (
      <span
        key={i}
        className="heart-particle"
        style={{
          left: `${(i * 8.3) % 100}%`,
          bottom: `${Math.random() * 20}%`,
          animationDelay: `${i * 0.7}s`,
          animationDuration: `${6 + (i % 4)}s`,
          fontSize: `${0.8 + (i % 3) * 0.4}rem`,
        }}
      >
        {hearts[i % hearts.length]}
      </span>
    ))}
  </div>
)

// ─── Gatekeeper ───────────────────────────────────────────────
const Gatekeeper = ({ config, onUnlock }) => {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  const normalize = (str) => str.trim().toLowerCase().replace(/\s/g, '')

  const handleSubmit = (e) => {
    e.preventDefault()
    const userAns = normalize(value)
    const correctAns = normalize(config.answer)
    if (userAns === correctAns) {
      onUnlock()
    } else {
      setError('Hmm, essa não é a resposta certa... Tente novamente 💔')
      setShake(true)
      setTimeout(() => setShake(false), 600)
    }
  }

  return (
    <div className="gatekeeper">
      <FloatingHearts />
      <motion.div
        className="gatekeeper-card"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={shake
          ? { x: [-8, 8, -8, 8, 0], opacity: 1, y: 0, scale: 1 }
          : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: shake ? 0.4 : 0.6, ease: 'easeOut' }}
      >
        <span className="gatekeeper-heart">💖</span>
        <h1 className="gatekeeper-title">Página Secreta</h1>
        <p className="gatekeeper-subtitle">Esta página foi criada especialmente para você</p>
        <p className="gatekeeper-question">{config.question}</p>
        <form onSubmit={handleSubmit}>
          <input
            className="gatekeeper-input"
            type="text"
            placeholder="Digite sua resposta..."
            value={value}
            onChange={(e) => { setValue(e.target.value); setError('') }}
            autoComplete="off"
          />
          <button type="submit" className="gatekeeper-btn">
            Entrar ✨
          </button>
        </form>
        <p className="gatekeeper-error">{error}</p>
      </motion.div>
    </div>
  )
}

export default Gatekeeper
