import { education } from '../data/content.js'

export default function Education() {
  return (
    <section id="education">
      <div className="sec-head">
        <div className="sec-eyebrow">04 · EDUCATION</div>
        <div className="sec-title">Academic Background</div>
      </div>
      <div className="timeline">
        {education.map((item) => (
          <div className="tl-item" key={item.title}>
            <div className="tl-year">{item.year}</div>
            <div className="tl-title">{item.title}</div>
            <div className="tl-sub">{item.sub}</div>
            <div className="tl-score">{item.score}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
