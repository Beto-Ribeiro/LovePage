import { motion } from 'framer-motion'

const Timeline = ({ events }) => {
  const hasImage = (src) => src && src !== '' && !src.endsWith('placeholder')

  return (
    <section className="section">
      <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
        <div className="section-label">
          <span>Nossa Trajetória</span>
        </div>
      </div>
      <h2 className="section-title">Momentos Especiais 📖</h2>

      <div className="timeline-wrapper">
        {/* Center line — hidden on mobile via CSS */}
        <div className="timeline-line" />

        {events.map((event, i) => (
          <motion.div
            key={i}
            className="timeline-item"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Spacer for alternating layout */}
            <div className="timeline-spacer" />

            {/* Dot on the line */}
            <div className="timeline-dot" />

            {/* Card */}
            <div className="timeline-content">
              {hasImage(event.image) ? (
                <img
                  src={event.image}
                  alt={event.imageAlt || event.title}
                  loading="lazy"
                />
              ) : (
                <div className="timeline-img-placeholder">
                  {i === 0 ? '❤️' : '🛍️'}
                </div>
              )}
              <div className="timeline-text">
                <p className="timeline-date">{event.date}</p>
                <h3 className="timeline-event-title">{event.title}</h3>
                <p className="timeline-description">{event.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Timeline
