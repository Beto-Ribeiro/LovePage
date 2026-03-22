import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Lightbox ─────────────────────────────────────────────────
const Lightbox = ({ images, index, onClose, onPrev, onNext }) => {
  const img = images[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <motion.div
      className="lightbox-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="lightbox-content"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="lightbox-close" onClick={onClose} aria-label="Fechar">✕</button>
        <img src={img.src} alt={img.caption} />
        {img.caption && <p className="lightbox-caption">{img.caption}</p>}
        <div className="lightbox-nav">
          <button onClick={onPrev} aria-label="Anterior">‹</button>
          <span className="lightbox-counter">{index + 1} / {images.length}</span>
          <button onClick={onNext} aria-label="Próxima">›</button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Gallery ──────────────────────────────────────────────────
const Gallery = ({ images }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const open  = (i) => setLightboxIndex(i)
  const close = () => setLightboxIndex(null)
  const prev  = useCallback(() => setLightboxIndex((i) => (i - 1 + images.length) % images.length), [images.length])
  const next  = useCallback(() => setLightboxIndex((i) => (i + 1) % images.length), [images.length])

  const hasImage = (src) => src && src !== ''

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
        <div className="section-label"><span>Galeria</span></div>
      </div>
      <h2 className="section-title">Nossas Memórias 📸</h2>

      <div className="gallery-grid">
        {images.map((img, i) => (
          <motion.div
            key={i}
            className="gallery-item"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            onClick={() => hasImage(img.src) && open(i)}
            style={{ cursor: hasImage(img.src) ? 'pointer' : 'default' }}
          >
            {hasImage(img.src) ? (
              <>
                <img src={img.src} alt={img.caption} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span className="gallery-caption">{img.caption}</span>
                </div>
              </>
            ) : (
              <div className="gallery-placeholder">
                <span className="gallery-placeholder-icon">📷</span>
                <span>Adicione uma foto aqui</span>
                <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>
                  gallery-{i + 1}.jpg em public/images/
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={images}
            index={lightboxIndex}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
