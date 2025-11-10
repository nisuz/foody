"use client"

import React from 'react'
import { usePathname } from 'next/navigation'

export default function LoadingBar() {
  const pathname = usePathname()
  const [progress, setProgress] = React.useState(0)
  const timers = React.useRef([])

  React.useEffect(() => {
    // When pathname changes, simulate a progressive top loading bar.
    if (!pathname) return

    // clear any existing timers
    timers.current.forEach((t: number) => window.clearTimeout(t))
    timers.current = []

    setProgress(6)

    // small delay then move faster
    timers.current.push(window.setTimeout(() => setProgress(38), 180) as unknown as number)
    timers.current.push(window.setTimeout(() => setProgress(68), 380) as unknown as number)
    // complete after navigation settles (adjust timing as needed)
    timers.current.push(window.setTimeout(() => setProgress(100), 900) as unknown as number)
    // hide after a bit
    timers.current.push(window.setTimeout(() => setProgress(0), 1200) as unknown as number)

    return () => {
      // clear timers on unmount or path change
      timers.current.forEach((t: number) => window.clearTimeout(t))
      timers.current = []
    }
  }, [pathname])

  return (
    <div className="loading-bar-outer" aria-hidden>
      <div
        className="loading-bar-inner"
        style={{ width: progress ? `${progress}%` : '0%', opacity: progress ? 1 : 0 }}
      />
    </div>
  )
}
