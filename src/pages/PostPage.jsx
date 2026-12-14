import { Link, Navigate, useParams } from 'react-router-dom'
import { formatPostDate, getPostBySlug } from '../data/blogPosts'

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
            return <h2 key={index}>{block.text}</h2>
          }
          if (block.type === 'code') {
            return (
              <pre key={index}>
                <code>{block.text}</code>
              </pre>
            )
          }
          return <p key={index}>{block.text}</p>
        })}
      </article>
    </main>
  )
}
