import { Link } from 'react-router-dom'
import ContributionGraph from '../components/ContributionGraph'
import DitherImage from '../components/DitherImage'
import LocalTime from '../components/LocalTime'
import { getLatestPosts, formatPostDate } from '../data/blogPosts'
import {
  experiences,
  interestStack,
  profile,
  projects,
  recognition,
  techStack,
} from '../data/portfolioData'

export default function HomePage() {
  const latestPosts = getLatestPosts(2)

  return (
    <main className="page">
      <section className="overview" id="overview">
        <ContributionGraph />

        <div className="profile">
          <DitherImage
            className="profile__photo"
            src={`https://avatars.githubusercontent.com/${profile.githubHandle}?s=200`}
            alt={`${profile.name} avatar`}
            size={88}
            levels={3}
          />
          <div>
            <h1>
              {profile.name}
              <span className="verified" aria-hidden="true">
                ✓
              </span>
            </h1>
            <p className="tagline">{profile.tagline}</p>
          </div>
        </div>

        <dl className="facts">
          <div>
            <dt>Role</dt>
            <dd>{profile.role}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                @{profile.githubHandle}
              </a>
            </dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd>
              <LocalTime />
            </dd>
          </div>
        </dl>

        <div className="bio">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="availability">{profile.availability}</p>
        </div>
      </section>

      <section className="block" id="projects">
        <header className="block__head">
          <h2>Projects</h2>
        </header>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id}>
              <article className="project-row">
                <span className="monogram" aria-hidden="true">
                  {project.monogram}
                </span>
                <div className="project-row__body">
                  <div className="project-row__title">
                    <h3>{project.title}</h3>
                    <p>
                      {project.year} · {project.meta}
                    </p>
                  </div>
                  <p>{project.description}</p>
                  <ul className="chips">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-row__links">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live ↗
                    </a>
                  ) : null}
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" id="writing">
        <header className="block__head">
          <h2>Writing</h2>
          <Link className="text-btn" to="/blog">
            View all
          </Link>
        </header>
        <ul className="writing-list">
          {latestPosts.map((post) => (
            <li key={post.slug}>
              <Link className="writing-row" to={`/blog/${post.slug}`}>
                <div>
                  <p className="writing-row__meta">
                    {formatPostDate(post.date)} · {post.readTime}
                  </p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" id="experience">
        <header className="block__head">
          <h2>Experience</h2>
        </header>
        <ul className="experience-list">
          {experiences.map((experience) => (
            <li key={`${experience.company}-${experience.role}`}>
              <article className="experience-row">
                <div>
                  <p className="kicker">{experience.period}</p>
                  <h3>{experience.role}</h3>
                  <p className="muted">{experience.company}</p>
                </div>
                <ul>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" id="stack">
        <header className="block__head">
          <h2>Stack</h2>
        </header>
        <div className="stack-grid">
          <div>
            <p className="kicker">Tech</p>
            <ul className="stack-list">
              {techStack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kicker">Focus</p>
            <ul className="stack-list">
              {interestStack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="block" id="recognition">
        <header className="block__head">
          <h2>Recognition</h2>
        </header>
        <ul className="recognition-list">
          {recognition.map((item) => (
            <li key={item.title}>
              {item.href ? (
                <a className="recognition-row" href={item.href} target="_blank" rel="noreferrer">
                  <strong>{item.title}</strong>
                  <span>{item.org}</span>
                  <p>{item.note}</p>
                </a>
              ) : (
                <div className="recognition-row">
                  <strong>{item.title}</strong>
                  <span>{item.org}</span>
                  <p>{item.note}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
