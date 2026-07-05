import { profile, stats } from '../data/content.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="eyebrow">
        <span className="blip" />
        {profile.eyebrow}
      </div>

      <h1>
        {profile.name} —<br />
        <span className="accent">{profile.tagline}</span>
      </h1>

      <p className="lede">{profile.summary}</p>

      <div className="hero-actions">
        <a className="btn primary" href="#projects">View Projects</a>
        <a className="btn ghost" href={profile.resumeUrl} download>
          Download Résumé
        </a>
        <a className="btn ghost" href="#contact">Get in Touch</a>
      </div>

      <div className="contact-row">
        <a href={`mailto:${profile.email}`}>✉ {profile.email}</a>
        <a href={`tel:${profile.phone}`}>☎ {profile.phone}</a>
        <a href={profile.github} target="_blank" rel="noreferrer">⌥ GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">⌥ LinkedIn</a>
        <span>📍 {profile.location}</span>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="num">{s.value}</div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
