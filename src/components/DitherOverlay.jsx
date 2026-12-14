import { useEffect, useRef } from 'react'
import { bayerThreshold } from '../lib/dither'

export default function DitherOverlay() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d', { alpha: true })

    const paint = () => {
      const width = 240
      const height = 240
      canvas.width = width
      canvas.height = height

      const image = ctx.createImageData(width, height)
      const { data } = image

      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const i = (y * width + x) * 4
          const radial = 1 - Math.hypot(x / width - 0.5, y / height - 0.4) * 1.25
          const wash = 42 + radial * 70
          const on = wash > bayerThreshold(x, y)
          data[i] = 255
          data[i + 1] = 255
          data[i + 2] = 255
          data[i + 3] = on ? 255 : 0
        }
      }

      ctx.putImageData(image, 0, 0)
    }

    paint()
    return undefined
  }, [])

  return <canvas ref={canvasRef} className="dither-overlay" aria-hidden="true" />
}
