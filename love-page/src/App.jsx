import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import data from './config/data.json'
import Gatekeeper from './components/Gatekeeper'
import Hero from './components/Hero'
import RelationshipCounter from './components/RelationshipCounter'
import Timeline from './components/Timeline'
import Gallery from './components/Gallery'
import AudioPlayer from './components/AudioPlayer'

function App() {
  const [unlocked, setUnlocked] = useState(!data.gatekeeper.enabled)

  return (
    <>
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="gate"
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5 }}
          >
            <Gatekeeper config={data.gatekeeper} onUnlock={() => setUnlocked(true)} />
          </motion.div>
        ) : (
          <motion.main
            key="page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* 1 — Hero */}
            <Hero config={data.hero} />

            {/* 2 — Contador */}
            <RelationshipCounter config={data.counter} />

            {/* 3 — Timeline */}
            <Timeline events={data.timeline} />

            {/* 4 — Galeria */}
            <Gallery images={data.gallery} />

            {/* 5 — Player de música */}
            <AudioPlayer config={data.audio} />

            {/* 6 — Footer */}
            <footer className="footer">
              <span className="footer-heart">❤️</span>
              <p className="footer-message">{data.footer.message}</p>
              <p className="footer-signature">{data.footer.signature}</p>
              <div className="footer-divider" />
              <p className="footer-copy">
                {new Date().getFullYear()} · Humberto &amp; Giovana
              </p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
