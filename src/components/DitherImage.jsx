import { useEffect, useRef, useState } from 'react'
import { ditherImageData } from '../lib/dither'

export default function DitherImage({
  src,
  alt,
  size = 88,
  className = '',
  levels = 3,
}) {
  const canvasRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const img = new Image()
    img.crossOrigin = 'anonymous'

    img.onload = () => {
      const drawSize = size * 2
      canvas.width = drawSize
      canvas.height = drawSize
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(img, 0, 0, drawSize, drawSize)
      const pixels = ctx.getImageData(0, 0, drawSize, drawSize)
      ditherImageData(pixels, { levels, contrast: 1.12 })
      ctx.putImageData(pixels, 0, 0)
      setFailed(false)
    }

    img.onerror = () => setFailed(true)
    img.src = src

    return undefined
  }, [src, size, levels])

  if (failed) {
    return (
      <img
        className={`dither-image dither-image--fallback ${className}`}
        src={src}
        alt={alt}
        width={size}
        height={size}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className={`dither-image ${className}`}
      width={size * 2}
      height={size * 2}
      role="img"
      aria-label={alt}
    />
  )
}
