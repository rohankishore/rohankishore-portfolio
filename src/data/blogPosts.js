export const blogPosts = [
  {
    slug: 'building-desktop-tools-with-pyqt6',
    title: 'Test Post 01: Building Native-Feeling Desktop Tools with PyQt6',
    date: '2026-12-10',
    readTime: '4 min read',
    tags: ['Test', 'Python', 'PyQt6'],
    excerpt:
      'Starting out my AI learning journey',
    content: [
      {
        type: 'paragraph',
        text: 'Well, i have been eyeing out on learning AI basics for a long time now but was always procrastinating. Between the s3 endsems, i got a divine dream from the creator himself urging me to learn AI from the basics so that i wont be replaced by a mere clanker, or even worse, work for one. ',
      },
      {
        type: 'heading',
        text: 'Definition of "Basics"',
      },
      {
        type: 'paragraph',
        text: 'I was fortunate enough to already have a pretty good hold of basic math required for AI, such as linear algebra , regressions, SVD, etc. So I jumped straight into the basic applications like price preditor models, fake line curves etc. Nevertheless, I had a course in S3 for the basics of AI and DS (which kind of helped me)(its hard to give KTU credits for their bullshittery)',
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
