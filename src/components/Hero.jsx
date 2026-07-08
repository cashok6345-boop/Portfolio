import { useEffect, useRef, useState } from 'react'
import profileImg from '../assets/profile.jpg'
import { kpis } from '../data/portfolioData'

function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0)
  const frame = useRef()

  useEffect(() => {
    if (typeof target !== 'number') return undefined
    let start = null

    function tick(now) {
      if (start === null) start = now
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }

    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [target, duration])

  return value
}

function Kpi({ value, label }) {
  const isNumeric = typeof value === 'number'
  const animated = useCountUp(isNumeric ? value : 0)
  return (
    <div>
      <div className="kpi-num">{isNumeric ? animated.toLocaleString() : value}</div>
      <div className="kpi-label">{label}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-content">
          <span className="eyebrow">Data Analyst</span>
          <h1>Every dataset has a destination.</h1>
          <p className="lead">
            I turn spreadsheets and SQL tables into dashboards people actually use — a 10-page
            Indian Railways analytics suite, a real estate pricing model, and a 700-player cricket
            ranking system. My toolkit: SQL, Python, Power BI, and a habit of checking every number
            twice.
          </p>

          <div className="kpi-row">
            {kpis.map((k) => (
              <Kpi key={k.label} value={k.value} label={k.label} />
            ))}
          </div>

          <div className="cta-row">
            <a href="#work" className="btn btn-primary">
              View flagship project
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="hero-photo-frame">
            <img src={profileImg} alt="Ashok Chippe" />
            <div className="hero-photo-badge">
              <span className="dot"></span>Bengaluru, India
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
