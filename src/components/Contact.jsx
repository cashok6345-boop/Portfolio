import { contact } from '../data/portfolioData'

export default function Contact() {
  return (
    <section id="contact">
      <div className="contact-card">
        <span className="eyebrow" style={{ justifyContent: 'center' }}>
          Next stop
        </span>
        <h2>Let's talk data.</h2>
        <p style={{ color: 'var(--slate)', marginTop: '1rem' }}>
          Open to Data Analyst and BI roles, based in {contact.location} — happy to walk through
          how any of this was built.
        </p>
        <div className="contact-links">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            {contact.linkedinLabel}
          </a>
          <a href={contact.github}>{contact.githubLabel}</a>
        </div>
        <p
          style={{
            color: 'var(--slate)',
            fontSize: '.8rem',
            marginTop: '1.75rem',
            fontFamily: 'var(--mono)',
          }}
        >
          Speaks {contact.languages}
        </p>
      </div>
    </section>
  )
}
