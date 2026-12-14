import { useEffect, useRef, useState } from 'react'
import './App.css'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  MailIcon,
  MapPinIcon,
} from './components/Icons'
import { profile, projects, skills, timeline } from './data/portfolio'

function App() {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
        copyTimerRef.current = null
      }, 2200)
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  }

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="brand">
            {profile.shortName}
          </a>
          <nav className="site-nav" aria-label="Navegação principal">
            <a href="#projetos">Projetos</a>
            <a href="#trajetoria">Trajetória</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section id="inicio" className="hero">
          <div className="location-pill">
            <MapPinIcon size={14} />
            <span>{profile.location}</span>
          </div>

          <h1 className="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tagline">“{profile.tagline}”</p>
          <p className="hero-bio">{profile.bio}</p>

          <div className="hero-actions">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a href="#contato" className="btn btn-secondary">
              <MailIcon size={16} />
              <span>Contato</span>
            </a>
          </div>

          <ul className="skills-list" aria-label="Áreas e tecnologias">
            {skills.map((skill) => (
              <li key={skill} className="skill-pill">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section id="projetos" className="section">
          <div className="section-header">
            <h2 className="section-title">Projetos &amp; Publicações</h2>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="section-link"
            >
              <span>Ver todos no GitHub</span>
              <ArrowUpRightIcon size={15} />
            </a>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>{project.period}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-footer">
                  <ul className="project-tags">
                    {project.tags.map((tag) => (
                      <li key={tag} className="tag-chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <span>{project.linkLabel}</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="trajetoria" className="section">
          <div className="section-header">
            <h2 className="section-title">Trajetória</h2>
          </div>

          <div className="timeline-list">
            {timeline.map((item) => (
              <article key={item.title} className="timeline-row">
                <div className="timeline-label">
                  <span className="timeline-badge">{item.label}</span>
                </div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contato" className="section">
          <div className="contact-card">
            <div className="contact-copy">
              <h2 className="section-title">Contato</h2>
              <p className="contact-text">
                Aberto a colaborações em pesquisa, visão computacional e
                desenvolvimento web.
              </p>
            </div>
            <div className="contact-actions">
              <a
                href={`mailto:${profile.email}`}
                className="btn btn-primary"
              >
                <MailIcon size={16} />
                <span>Enviar e-mail</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-secondary"
              >
                {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                <span>{copied ? 'Copiado' : 'Copiar e-mail'}</span>
              </button>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <GitHubIcon size={16} />
                <span>{profile.githubHandle}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 {profile.name}</span>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
