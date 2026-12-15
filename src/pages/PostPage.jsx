import { Link, Navigate, useParams } from 'react-router-dom'
import { formatPostDate, getPostBySlug } from '../data/blogPosts'

const INLINE_TOKEN_RE =
  /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g

function renderInline(text) {
  const parts = text.split(INLINE_TOKEN_RE)
  return parts.map((part, index) => {
    if (!part) return null

    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index}>{part.slice(1, -1)}</code>
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch) {
      const [, label, href] = linkMatch
      return (
        <a key={index} href={href} target="_blank" rel="noreferrer">
          {label}
        </a>
      )
    }

    return part
  })
}

export default function PostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) return <Navigate to="/blog" replace />

  return (
    <main className="page page--post">
      <Link className="text-btn" to="/blog">
        ← All writing
      </Link>

      <header className="post-hero">
        <p className="writing-row__meta">
          {formatPostDate(post.date)} · {post.readTime}
        </p>
        <h1>{post.title}</h1>
        <ul className="chips">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>

      <article className="prose">
        {post.content.map((block, index) => {
          if (block.type === 'heading') {
            if (block.level === 1) return <h2 key={index}>{renderInline(block.text)}</h2>
            if (block.level === 3) return <h3 key={index}>{renderInline(block.text)}</h3>
            return <h2 key={index}>{renderInline(block.text)}</h2>
          }
          if (block.type === 'code') {
            return (
              <pre key={index}>
                <code>{block.text}</code>
              </pre>
            )
          }
          if (block.type === 'blockquote') {
            return <blockquote key={index}>{renderInline(block.text)}</blockquote>
          }
          if (block.type === 'list') {
            const ListTag = block.ordered ? 'ol' : 'ul'
            return (
              <ListTag key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item)}</li>
                ))}
              </ListTag>
            )
          }
          if (block.type === 'hr') {
            return <hr key={index} />
          }
          return <p key={index}>{renderInline(block.text)}</p>
        })}
      </article>
    </main>
  )
}
