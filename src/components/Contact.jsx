import { useState } from 'react'
import { profile } from '../data/content.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend here — this just opens the user's email client
    // pre-filled with the message. Swap this out later for a real
    // API call once you build the MERN backend.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(form.message)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact">
      <div className="contact-box">
        <h2>Let's build something.</h2>
        <p>Open to software engineering and machine learning roles. Reach out — I usually reply within a day.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn primary">Send</button>
          {sent && <p className="sent-note">Opening your email client…</p>}
        </form>

        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>✉ Email</a>
          <a href={`tel:${profile.phone}`}>☎ Call</a>
          <a href={profile.github} target="_blank" rel="noreferrer">⌥ GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">⌥ LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
