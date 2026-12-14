import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { navItems, profile } from '../data/portfolioData'
import CommandBar from './CommandBar'
import DitherOverlay from './DitherOverlay'

const sectionIds = navItems.map((item) => item.id)

export default function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const onBlog = location.pathname.startsWith('/blog')
  const [active, setActive] = useState(onBlog ? 'writing' : 'overview')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
    if (onBlog) {
      setActive('writing')
      return undefined
    }

    const seen = new Map()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          seen.set(entry.target.id, entry.isIntersecting && entry.intersectionRatio > 0.12)
        })
        const current = [...sectionIds].reverse().find((id) => seen.get(id))
        if (current) setActive(current)
      },
      { rootMargin: '-16% 0px -58% 0px', threshold: [0.12, 0.35] }
    )

    sectionIds.forEach((id) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [onBlog, location.pathname])

  const goToSection = (event, id) => {
    event.preventDefault()
    setMenuOpen(false)
    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

    if (location.pathname !== '/') {
      navigate('/')
      window.setTimeout(scroll, 80)
      return
    }
    scroll()
  }

  return (
    <div className="frame">
      <DitherOverlay />

      <aside className={`sidebar ${menuOpen ? 'is-open' : ''}`}>
        <NavLink className="brand" to="/" onClick={() => setMenuOpen(false)}>
          {profile.brand}
        </NavLink>

        <nav aria-label="Page sections">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
              onClick={(event) => goToSection(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <header className="topbar">
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <NavLink className="brand brand--mobile" to="/">
          {profile.brand}
        </NavLink>

        <div className="topbar__actions">
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
            GH
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            in
          </a>
        </div>
      </header>

      <div className="stage">{children}</div>
      <CommandBar />
    </div>
  )
}
