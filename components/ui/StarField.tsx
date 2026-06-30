'use client'
import { useEffect, useRef } from 'react'

export function StarField({ count = 40 }: { count?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.innerHTML = ''
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div')
      const size = 1 + Math.random() * 3
      star.className = 'star-particle'
      star.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        animation-delay:${Math.random() * 4}s;
        animation-duration:${2 + Math.random() * 3}s;
        opacity:${0.3 + Math.random() * 0.7};
      `
      el.appendChild(star)
    }
  }, [count])

  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    />
  )
}
