export const BAYER8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
]

export function bayerThreshold(x, y) {
  return ((BAYER8[y & 7][x & 7] + 0.5) / 64) * 255
}

export function luminance(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function ditherImageData(imageData, { levels = 2, contrast = 1.08 } = {}) {
  const { data, width, height } = imageData
  const step = 255 / Math.max(1, levels - 1)

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4
      let gray = luminance(data[i], data[i + 1], data[i + 2])
      gray = Math.max(0, Math.min(255, (gray - 128) * contrast + 128))
      const threshold = bayerThreshold(x, y)
      const biased = gray + (threshold - 127.5) * (1 / levels)
      const quantized = Math.round(biased / step) * step
      const value = Math.max(0, Math.min(255, quantized))
      data[i] = value
      data[i + 1] = value
      data[i + 2] = value
      data[i + 3] = data[i + 3]
    }
  }

  return imageData
}
