'use client'

import React from 'react'

interface SnowflakeItem {
  id: number
  left: string
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
  kind: 'bubble' | 'flake'
}

// Deterministic positions/timings avoid React hydration mismatches and keep CPU usage near zero.
const SNOW_ITEMS: SnowflakeItem[] = [
  { id: 1, left: '3%', size: 8, duration: 11, delay: -2, drift: 22, opacity: 0.75, kind: 'bubble' },
  { id: 2, left: '7%', size: 12, duration: 14, delay: -7, drift: -26, opacity: 0.65, kind: 'flake' },
  { id: 3, left: '11%', size: 6, duration: 9.5, delay: -4, drift: 18, opacity: 0.8, kind: 'bubble' },
  { id: 4, left: '16%', size: 14, duration: 16, delay: -11, drift: -20, opacity: 0.6, kind: 'bubble' },
  { id: 5, left: '21%', size: 11, duration: 12.5, delay: -5, drift: 28, opacity: 0.7, kind: 'flake' },
  { id: 6, left: '26%', size: 7, duration: 10, delay: -1, drift: -16, opacity: 0.8, kind: 'bubble' },
  { id: 7, left: '31%', size: 10, duration: 13.5, delay: -9, drift: 24, opacity: 0.72, kind: 'bubble' },
  { id: 8, left: '36%', size: 13, duration: 15, delay: -3, drift: -28, opacity: 0.65, kind: 'flake' },
  { id: 9, left: '41%', size: 6, duration: 9, delay: -6, drift: 14, opacity: 0.78, kind: 'bubble' },
  { id: 10, left: '46%', size: 11, duration: 13, delay: -12, drift: -22, opacity: 0.7, kind: 'bubble' },
  { id: 11, left: '51%', size: 14, duration: 15.5, delay: -4.5, drift: 25, opacity: 0.65, kind: 'flake' },
  { id: 12, left: '56%', size: 7, duration: 10.5, delay: -8, drift: -18, opacity: 0.8, kind: 'bubble' },
  { id: 13, left: '61%', size: 10, duration: 12, delay: -2.5, drift: 20, opacity: 0.74, kind: 'bubble' },
  { id: 14, left: '66%', size: 13, duration: 14.5, delay: -10, drift: -24, opacity: 0.66, kind: 'flake' },
  { id: 15, left: '71%', size: 6, duration: 9.8, delay: -5.5, drift: 16, opacity: 0.78, kind: 'bubble' },
  { id: 16, left: '76%', size: 12, duration: 13.8, delay: -1, drift: -26, opacity: 0.68, kind: 'bubble' },
  { id: 17, left: '81%', size: 15, duration: 16.5, delay: -7.5, drift: 22, opacity: 0.62, kind: 'flake' },
  { id: 18, left: '86%', size: 8, duration: 11.2, delay: -3.5, drift: -18, opacity: 0.76, kind: 'bubble' },
  { id: 19, left: '91%', size: 10, duration: 12.8, delay: -9.5, drift: 20, opacity: 0.7, kind: 'bubble' },
  { id: 20, left: '95%', size: 13, duration: 15.2, delay: -6.5, drift: -22, opacity: 0.68, kind: 'flake' },
  { id: 21, left: '14%', size: 9, duration: 11.8, delay: -13, drift: 24, opacity: 0.72, kind: 'bubble' },
  { id: 22, left: '29%', size: 8, duration: 10.8, delay: -8.5, drift: -14, opacity: 0.74, kind: 'bubble' },
  { id: 23, left: '44%', size: 11, duration: 14.2, delay: -2.2, drift: 19, opacity: 0.68, kind: 'bubble' },
  { id: 24, left: '59%', size: 9, duration: 11.5, delay: -11.5, drift: -21, opacity: 0.72, kind: 'bubble' },
  { id: 25, left: '74%', size: 7, duration: 9.6, delay: -4.2, drift: 17, opacity: 0.78, kind: 'bubble' },
  { id: 26, left: '89%', size: 11, duration: 13.2, delay: -12.5, drift: -20, opacity: 0.7, kind: 'bubble' },
]

/**
 * Lightweight, non-blocking Christmas snow bubbles overlay rendered globally.
 */
export default function SnowfallOverlay() {
  return (
    <div className="snowfall-overlay" aria-hidden="true">
      {SNOW_ITEMS.map((item) => {
        const style = {
          left: item.left,
          width: `${item.size}px`,
          height: `${item.size}px`,
          fontSize: `${item.size + 2}px`,
          opacity: item.opacity,
          animationDuration: `${item.duration}s`,
          animationDelay: `${item.delay}s`,
          '--snow-drift': `${item.drift}px`,
        } as React.CSSProperties

        return (
          <span
            key={item.id}
            className={item.kind === 'bubble' ? 'snow-bubble' : 'snow-flake'}
            style={style}
          >
            {item.kind === 'flake' ? '❄' : null}
          </span>
        )
      })}
    </div>
  )
}
