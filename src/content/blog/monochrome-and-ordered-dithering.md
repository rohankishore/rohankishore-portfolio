---
title: "Test Post 02: Monochrome Interfaces & Bayer Ordered Dithering"
date: "2026-12-04"
readTime: "3 min read"
tags: ["Test", "Design", "Dithering"]
excerpt: "Exploring 1-bit Bayer matrices, hairline borders, and why stripping away color forces better typography and visual hierarchy."
---

This is the second test blog post. Together with Test Post 01, it populates the latest two items in the Writing section on the main page while living in the full archive on the Blog page.

## How 4×4 Bayer Dithering Works

Ordered dithering compares each grayscale pixel against a repeating 4×4 threshold matrix. Instead of muddying a gradient into flat gray, it turns tone into crisp, structured black-and-white pixels — giving monochrome interfaces unmistakable texture.

```javascript
const bayer4x4 = [
  [ 0,  8,  2, 10],
  [12,  4, 14,  6],
  [ 3, 11,  1,  9],
  [15,  7, 13,  5],
];
```

When everything is black, white, and hairline gray, alignment and contrast do all the heavy lifting.
