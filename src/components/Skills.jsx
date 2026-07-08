import { skillCategories } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills">
      <span className="eyebrow">Toolkit</span>
      <h2>Skills</h2>
      <div className="skill-grid">
        {skillCategories.map((cat) => (
          <div key={cat.label}>
            <div className="skill-cat-label">{cat.label}</div>
            <div className="chip-row">
              {cat.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
