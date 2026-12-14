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
import { portfolioContent, type Locale } from './data/portfolio'

const LOCALE_STORAGE_KEY = 'portfolio-locale'

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'pt-BR'
  }

  const langParam = new URLSearchParams(window.location.search)
    .get('lang')
    ?.toLowerCase()

  if (langParam === 'en') {
    return 'en'
  }

  if (langParam === 'pt' || langParam === 'pt-br') {
    return 'pt-BR'
  }

  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (stored === 'en' || stored === 'pt-BR') {
      return stored
    }
  } catch {
    // localStorage may be unavailable in restricted contexts
  }

  return 'pt-BR'
}

function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  const content = portfolioContent[locale]
  const {
    profile,
    skills,
    projects,
    timeline,
    nav,
    hero,
    projectsSection,
    timelineSection,
    contactSection,
    footer,
  } = content

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = content.meta.title

    const descriptionMeta = document.querySelector('meta[name="description"]')
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', content.meta.description)
    }

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
    } catch {
      // localStorage may be unavailable in restricted contexts
    }
  }, [locale, content.meta.title, content.meta.description])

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
          <div className="header-right">
            <nav className="site-nav" aria-label={nav.ariaLabel}>
              <a href="#projetos">{nav.projects}</a>
              <a href="#trajetoria">{nav.timeline}</a>
              <a href="#contato">{nav.contact}</a>
            </nav>
            <div
              className="lang-switcher"
              role="group"
              aria-label={nav.languageSwitcherAriaLabel}
            >
              <button
                type="button"
                onClick={() => setLocale('pt-BR')}
                className={locale === 'pt-BR' ? 'lang-btn active' : 'lang-btn'}
                aria-pressed={locale === 'pt-BR'}
                aria-label="Português (Brasil)"
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={locale === 'en' ? 'lang-btn active' : 'lang-btn'}
                aria-pressed={locale === 'en'}
                aria-label="English"
              >
                EN
              </button>
            </div>
          </div>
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
              <span>{hero.githubLabel}</span>
            </a>
            <a href="#contato" className="btn btn-secondary">
              <MailIcon size={16} />
              <span>{hero.contactLabel}</span>
            </a>
          </div>

          <ul className="skills-list" aria-label={hero.skillsAriaLabel}>
            {skills.map((skill) => (
              <li key={skill} className="skill-pill">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section id="projetos" className="section">
          <div className="section-header">
            <h2 className="section-title">{projectsSection.title}</h2>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="section-link"
            >
              <span>{projectsSection.viewAllLabel}</span>
              <ArrowUpRightIcon size={15} />
            </a>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.id} className="project-card">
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
            <h2 className="section-title">{timelineSection.title}</h2>
          </div>

          <div className="timeline-list">
            {timeline.map((item) => (
              <article key={item.id} className="timeline-row">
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
              <h2 className="section-title">{contactSection.title}</h2>
              <p className="contact-text">{contactSection.description}</p>
            </div>
            <div className="contact-actions">
              <a
                href={`mailto:${profile.email}`}
                className="btn btn-primary"
              >
                <MailIcon size={16} />
                <span>{contactSection.sendEmailLabel}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-secondary"
              >
                {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                <span>
                  {copied
                    ? contactSection.copiedLabel
                    : contactSection.copyEmailLabel}
                </span>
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
            {footer.githubLabel}
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
