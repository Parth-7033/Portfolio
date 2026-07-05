import { useState } from 'react'
import { skills } from '../data/content.js'

export default function Skills() {
  // small bit of interactivity: click a category to highlight just that group
  const [active, setActive] = useState(null)

  return (
    <section id="skills">
      <div className="sec-head">
        <div className="sec-eyebrow">02 · SKILLS</div>
        <div className="sec-title">Technical Toolkit</div>
      </div>

      <div className="skill-cats">
        {skills.map((group) => (
          <div
            className={`skill-cat ${active === group.category ? 'active' : ''}`}
            key={group.category}
            onClick={() =>
              setActive(active === group.category ? null : group.category)
            }
          >
            <h4>{group.category}</h4>
            <div className="chips">
              {group.items.map((item) => (
                <span className="chip" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
