import { flagshipProject, otherProjects } from '../data/portfolioData'

export default function Work() {
  return (
    <section id="work">
      <span className="eyebrow">Flagship project</span>
      <h2>{flagshipProject.title}</h2>

      <div className="card" style={{ marginTop: '2rem' }}>
        <p style={{ color: 'var(--slate)', maxWidth: '70ch' }}>{flagshipProject.description}</p>

        <div className="tag-row">
          {flagshipProject.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="skill-cat-label" style={{ marginTop: '1.5rem' }}>
          Report pages
        </div>
        <div className="tabstrip">
          {flagshipProject.pages.map((p, i) => (
            <span className={`tab${i === 0 ? ' active' : ''}`} key={p}>
              {p}
            </span>
          ))}
        </div>

        <div className="proj-links">
          <a href={flagshipProject.reportLink}>View report →</a>
          <a href={flagshipProject.githubLink}>View on GitHub →</a>
        </div>
      </div>

      <div className="other-grid">
        {otherProjects.map((proj) => (
          <div className="card project-card" key={proj.title}>
            <h3>{proj.title}</h3>
            <div className="tag-row">
              {proj.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <p className="overview">{proj.overview}</p>
            <ul className="mini-list">
              {proj.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="proj-links">
              <a href={proj.reportLink}>View report →</a>
              <a href={proj.githubLink}>View on GitHub →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
