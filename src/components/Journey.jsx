import { stations } from '../data/portfolioData'

export default function Journey() {
  return (
    <section id="journey">
      <span className="eyebrow">How the data gets there</span>
      <h2>The line runs through five stations.</h2>
      <div className="route">
        {stations.map((s, i) => (
          <div className="station" key={s.title}>
            <div className="station-dot"></div>
            <div className="station-idx">STATION {String(i + 1).padStart(2, '0')}</div>
            <div className="station-title">{s.title}</div>
            <div className="station-cap">{s.caption}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
