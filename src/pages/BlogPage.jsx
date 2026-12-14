import { Link } from 'react-router-dom'
import { formatPostDate, getSortedPosts } from '../data/blogPosts'

export default function BlogPage() {
  const posts = getSortedPosts()

  return (
    <main className="page page--blog">
      <header className="blog-hero">
        <p className="kicker">Writing</p>
        <h1>Blog</h1>
        <p>
          I occasionally write here about tech, my personal life and my learning journey. 
          I just started to blog so this page will most probably be ass, so forgive me for that.
        </p>
      </header>

      <ul className="writing-list writing-list--full">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link className="writing-row" to={`/blog/${post.slug}`}>
              <div>
                <p className="writing-row__meta">
                  {formatPostDate(post.date)} · {post.readTime}
                </p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <ul className="chips">
                  {post.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
