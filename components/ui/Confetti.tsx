'use client'
import { useEffect, useRef } from 'react'

const COLORS = ['#7C3AED', '#EC4899', '#F97316', '#10B981', '#F59E0B', '#3B82F6', '#EF4444', '#A855F7']

export function Confetti({ count = 30 }: { count?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return
    container.innerHTML = ''

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div')
      const size = 4 + Math.random() * 8
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const isCircle = Math.random() > 0.5
      el.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        left: ${Math.random() * 100}%;
        top: ${-10 + Math.random() * 30}%;
        border-radius: ${isCircle ? '50%' : '3px'};
        animation: confetti-fall ${2.5 + Math.random() * 3}s linear ${Math.random() * 3}s infinite;
        opacity: 0.8;
        pointer-events: none;
      `
      container.appendChild(el)
    }
  }, [count])

  return <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true" />
}
