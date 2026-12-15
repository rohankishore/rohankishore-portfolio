---
title: "Test Post 01: Building Native-Feeling Desktop Tools with PyQt6"
date: "2026-12-10"
readTime: "6 min read"
tags: ["AI", "Learning", "ML"]
excerpt: "Starting out my AI learning journey"
---

Well, i have been eyeing out on learning AI basics for a long time now but was always procrastinating. Between the s3 endsems, i got a divine dream from the creator himself urging me to learn AI from the basics so that i wont be replaced by a mere clanker, or even worse, work for one.

## Definition of "Basics"

I was fortunate enough to already have a pretty good hold of basic math required for AI, such as linear algebra , regressions, SVD, etc. So I jumped straight into the basic applications like price preditor models, fake line curves etc. Nevertheless, I had a course in S3 for the basics of AI and DS (which kind of helped me)(its hard to give KTU credits for their bullshittery)

```python
from PyQt6.QtWidgets import QApplication, QMainWindow

# Keep UI state decoupled from heavy file I/O
app = QApplication([])
window = QMainWindow()
window.show()
```

The biggest takeaway: keep worker threads clean, avoid blocking the main event loop, and design every panel so it feels intentional even in pure monochrome.
