import { projects } from '../data/content.js'

function ProjectCard({ project }) {
  return (
    <div className="project">
      <div>
        <div className="project-title">{project.title}</div>
        <div className="project-stack">{project.stack}</div>
        <ul>
          {project.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
      <div className="project-metrics">
        {project.metrics.map((m) => (
          <div className="metric-badge" key={m.label}>
            <div className="val">{m.value}</div>
            <div className="lbl">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="sec-head">
        <div className="sec-eyebrow">03 · PROJECTS</div>
        <div className="sec-title">Selected Work</div>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.title} />
        ))}
      </div>
    </section>
  )
}
