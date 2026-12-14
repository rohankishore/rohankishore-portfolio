export const blogPosts = [
  {
    slug: 'building-desktop-tools-with-pyqt6',
    title: 'Test Post 01: Building Native-Feeling Desktop Tools with PyQt6',
    date: '2026-12-10',
    readTime: '4 min read',
    tags: ['Test', 'Python', 'PyQt6'],
    excerpt:
      'Notes from building Aura Text and Schemix — why desktop utilities still matter, structuring QScintilla editors, and keeping Python UIs snappy.',
    content: [
      {
        type: 'paragraph',
        text: 'This is a test blog post wired into the dynamic Writing section. Any new entry added to src/data/blogPosts.js with a newer date automatically bubbles to the top two slots on the home page.',
      },
      {
        type: 'heading',
        text: 'Why Desktop Tooling Still Wins',
      },
      {
        type: 'paragraph',
        text: 'Browser tabs are great until you need low-latency file access, keyboard-first workflows, or offline reliability. Building Aura Text and Schemix in PyQt6 showed me how much polish you can achieve when you treat layout spacing, font rendering, and state management with the same care as modern web apps.',
      },
      {
        type: 'code',
        text: 'from PyQt6.QtWidgets import QApplication, QMainWindow\n\n# Keep UI state decoupled from heavy file I/O\napp = QApplication([])\nwindow = QMainWindow()\nwindow.show()',
      },
      {
        type: 'paragraph',
        text: 'The biggest takeaway: keep worker threads clean, avoid blocking the main event loop, and design every panel so it feels intentional even in pure monochrome.',
      },
    ],
  },
  {
    slug: 'monochrome-and-ordered-dithering',
    title: 'Test Post 02: Monochrome Interfaces & Bayer Ordered Dithering',
    date: '2026-12-04',
    readTime: '3 min read',
    tags: ['Test', 'Design', 'Dithering'],
    excerpt:
      'Exploring 1-bit Bayer matrices, hairline borders, and why stripping away color forces better typography and visual hierarchy.',
    content: [
      {
        type: 'paragraph',
        text: 'This is the second test blog post. Together with Test Post 01, it populates the latest two items in the Writing section on the main page while living in the full archive on the Blog page.',
      },
      {
        type: 'heading',
        text: 'How 4×4 Bayer Dithering Works',
      },
      {
        type: 'paragraph',
        text: 'Ordered dithering compares each grayscale pixel against a repeating 4×4 threshold matrix. Instead of muddying a gradient into flat gray, it turns tone into crisp, structured black-and-white pixels — giving monochrome interfaces unmistakable texture.',
      },
      {
        type: 'code',
        text: 'const bayer4x4 = [\n  [ 0,  8,  2, 10],\n  [12,  4, 14,  6],\n  [ 3, 11,  1,  9],\n  [15,  7, 13,  5],\n];',
      },
      {
        type: 'paragraph',
        text: 'When everything is black, white, and hairline gray, alignment and contrast do all the heavy lifting.',
      },
    ],
  },
]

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
