import { experience, education } from '../data/portfolioData'

export default function Background() {
  return (
    <section id="about">
      <span className="eyebrow">Background</span>
      <h2>Experience & Education</h2>
      <div style={{ marginTop: '2.5rem', maxWidth: '65ch' }}>
        <div className="timeline-item">
          <div className="timeline-date">{experience.date}</div>
          <div className="timeline-role">{experience.role}</div>
          <div style={{ color: 'var(--slate)', fontSize: '.92rem' }}>{experience.summary}</div>
        </div>

        <div className="timeline-item">
          <div className="timeline-date">{education.date}</div>
          <div className="timeline-role">{education.degree}</div>
          <div style={{ color: 'var(--slate)', fontSize: '.92rem' }}>{education.detail}</div>
        </div>

        <div className="timeline-item">
          <div className="timeline-date">[Year]</div>
          <div className="timeline-role">[Certification Name] — [Issuer]</div>
          <div className="placeholder-text">
            // e.g. Microsoft Power BI, SQL, or Python certifications, if you have any
          </div>
        </div>
      </div>
    </section>
  )
}
