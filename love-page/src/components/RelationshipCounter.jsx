import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const pad = (n) => String(n).padStart(2, '0')

const calcTime = (startDate) => {
  const start = new Date(startDate).getTime()
  const now = Date.now()
  let diff = Math.floor((now - start) / 1000)

  const years = Math.floor(diff / (365.25 * 24 * 3600))
  diff -= Math.floor(years * 365.25 * 24 * 3600)
  const months = Math.floor(diff / (30.4375 * 24 * 3600))
  diff -= Math.floor(months * 30.4375 * 24 * 3600)
  const days = Math.floor(diff / (24 * 3600))
  diff -= days * 24 * 3600
  const hours = Math.floor(diff / 3600)
  diff -= hours * 3600
  const minutes = Math.floor(diff / 60)
  const seconds = diff % 60

  return { years, months, days, hours, minutes, seconds }
}

const units = [
  { key: 'years',   label: 'anos'     },
  { key: 'months',  label: 'meses'    },
  { key: 'days',    label: 'dias'     },
  { key: 'hours',   label: 'horas'    },
  { key: 'minutes', label: 'minutos'  },
  { key: 'seconds', label: 'segundos' },
]

const RelationshipCounter = ({ config }) => {
  const [time, setTime] = useState(calcTime(config.startDate))

  useEffect(() => {
    const id = setInterval(() => setTime(calcTime(config.startDate)), 1000)
    return () => clearInterval(id)
  }, [config.startDate])

  return (
    <section className="counter-section">
      <motion.h2
        className="counter-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        ❤️ Nosso tempo juntos
      </motion.h2>

      <div className="counter-grid">
        {units.map((u, i) => (
          <motion.div
            key={u.key}
            className="counter-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <span className="counter-value">{pad(time[u.key])}</span>
            <span className="counter-unit">{u.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.p
        className="counter-label"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        {config.label}
      </motion.p>
    </section>
  )
}

export default RelationshipCounter
