import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSortedPosts } from '../data/blogPosts'
import { navItems } from '../data/portfolioData'

export default function CommandBar() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const items = useMemo(() => {
    const posts = getSortedPosts().map((post) => ({
      id: post.slug,
      label: post.title,
      hint: 'Writing',
      run: () => navigate(`/blog/${post.slug}`),
    }))

    const nav = navItems.map((item) => ({
      id: item.id,
      label: item.label,
      hint: 'Jump',
      run: () => {
        navigate('/')
        requestAnimationFrame(() => {
          document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
        })
      },
    }))

    return [
      ...nav,
      { id: 'blog', label: 'All writing', hint: 'Blog', run: () => navigate('/blog') },
      ...posts,
    ]
  }, [navigate])

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  )

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const run = (item) => {
    item.run()
    setOpen(false)
    setQuery('')
  }

  return (
    <>
      <button className="command-bar" type="button" onClick={() => setOpen(true)}>
        <span className="command-bar__dot" aria-hidden="true" />
        Ask, jump, or search…
        <kbd>⌘</kbd>
        <kbd>K</kbd>
      </button>

      {open ? (
        <div className="command-modal" role="dialog" aria-modal="true" aria-label="Command palette">
          <button className="command-modal__backdrop" type="button" onClick={() => setOpen(false)} />
          <div className="command-modal__panel">
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Jump to a section or post"
              onKeyDown={(event) => {
                if (event.key === 'Enter' && filtered[0]) run(filtered[0])
              }}
            />
            <ul>
              {filtered.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => run(item)}>
                    <span>{item.label}</span>
                    <em>{item.hint}</em>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  )
}
