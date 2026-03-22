import { motion } from 'framer-motion'

const Hero = ({ config }) => {
  const hasImage = config.backgroundImage && config.backgroundImage !== '/images/hero.jpg'

  return (
    <section className="hero">
      {/* Background */}
      <div
        className="hero-bg"
        style={
          hasImage
            ? { backgroundImage: `url(${config.backgroundImage})` }
            : {
                background:
                  'linear-gradient(135deg, #1a0a12 0%, #8b1a4a 40%, #5c0f30 70%, #1a0a12 100%)',
              }
        }
      />
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content">
        <motion.span
          className="hero-label"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          💌 Uma história de amor
        </motion.span>

        <motion.h1
          className="hero-names"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {config.names.split('&').map((name, i) => (
            <span key={i}>
              {i === 1 && <span style={{ color: 'var(--rose)' }}> & </span>}
              {i === 1 ? <span style={{ color: 'var(--rose)' }}>{name.trim()}</span> : name.trim()}
            </span>
          ))}
        </motion.h1>

        <motion.div
          className="hero-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {config.subtitle}
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>rolar</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  )
}

export default Hero
