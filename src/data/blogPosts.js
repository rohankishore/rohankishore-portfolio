import {
  estimateReadTime,
  parseMarkdownBlocks,
  parseMarkdownFile,
} from '../lib/markdown'

const postModules = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function slugFromPath(filePath) {
  return filePath.split('/').pop().replace(/\.md$/i, '')
}

export const blogPosts = Object.entries(postModules).map(([path, raw]) => {
  const { data, content } = parseMarkdownFile(raw)
  const slug = data.slug || slugFromPath(path)

  return {
    slug,
    title: data.title || slug,
    date: data.date || '2026-01-01',
    readTime: data.readTime || estimateReadTime(content),
    tags: Array.isArray(data.tags) ? data.tags : [],
    excerpt: data.excerpt || '',
    content: parseMarkdownBlocks(content),
  }
})

export function getSortedPosts() {
  return [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getLatestPosts(count = 2) {
  return getSortedPosts().slice(0, count)
}

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug) ?? null
}

export function formatPostDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00`)
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
