'use client'
import { useEffect } from 'react'

export function VictoryConfetti({ active }: { active: boolean }) {
  useEffect(() => {
    if (!active) return
    const colors = ['#E8821A', '#F5C842', '#FF6B35', '#FFD700', '#FF4444', '#00FF88', '#4488FF']
    const pieces: HTMLElement[] = []

    for (let i = 0; i < 80; i++) {
      const el = document.createElement('div')
      el.className = 'confetti-piece'
      const size = 6 + Math.random() * 10
      const isRect = Math.random() > 0.5
      el.style.cssText = `
        width: ${isRect ? size * 1.5 : size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}vw;
        top: -20px;
        border-radius: ${isRect ? '2px' : '50%'};
        animation-duration: ${2 + Math.random() * 3}s;
        animation-delay: ${Math.random() * 1.5}s;
        transform: rotate(${Math.random() * 360}deg);
      `
      document.body.appendChild(el)
      pieces.push(el)
    }

    const cleanup = setTimeout(() => {
      pieces.forEach(p => p.remove())
    }, 6000)

    return () => {
      clearTimeout(cleanup)
      pieces.forEach(p => p.remove())
    }
  }, [active])

  return null
}
