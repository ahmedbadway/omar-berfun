import { useEffect, useRef } from 'react'
import { video } from '../utils/Images'

// Fullscreen fixed background video used on every page.
// The client replaces public/video/bg.mp4 (see public/image/README.md).
export default function BgVideo() {
  const videoSrc = video('bg.mp4')
  const videoRef = useRef(null)

  // iOS Safari needs a manual play() call after mount (autoplay alone is unreliable).
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <div className="fixed inset-0" style={{ zIndex: -1, background: 'var(--page)' }} aria-hidden="true">
      <video
        ref={videoRef}
        className="bg-video h-full w-full"
        style={{ objectFit: 'cover', objectPosition: 'center' }}
        autoPlay
        muted
        loop
        playsInline
        webkit-playsinline="true"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      {/* Dark overlay keeps page content readable */}
      <div className="absolute inset-0" style={{ background: 'var(--scrim)' }} />
    </div>
  )
}
