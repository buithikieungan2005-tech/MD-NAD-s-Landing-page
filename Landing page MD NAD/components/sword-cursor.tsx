'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  life: number
}

export default function SwordCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [particles, setParticles] = useState<Particle[]>([])
  const [visible, setVisible] = useState(false)
  const particleId = useRef(0)
  const lastPos = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      setPos({ x, y })
      setVisible(true)

      const dx = x - lastPos.current.x
      const dy = y - lastPos.current.y
      const speed = Math.sqrt(dx * dx + dy * dy)

      if (speed > 2) {
        const count = Math.min(Math.floor(speed / 4), 5)
        const newParticles: Particle[] = Array.from({ length: count }, () => ({
          id: particleId.current++,
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          size: Math.random() * 4 + 2,
          opacity: Math.random() * 0.8 + 0.2,
          life: 600 + Math.random() * 400,
        }))
        setParticles(prev => [...prev.slice(-30), ...newParticles])
      }
      lastPos.current = { x, y }
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
    }
  }, [])

  // Age out particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.filter(p => Date.now() - p.id * 0 < p.life).slice(-25))
    }, 50)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timers: NodeJS.Timeout[] = []
    particles.forEach(p => {
      const t = setTimeout(() => {
        setParticles(prev => prev.filter(pp => pp.id !== p.id))
      }, p.life)
      timers.push(t)
    })
    return () => timers.forEach(clearTimeout)
  }, [particles.length]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Particles */}
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: p.opacity, scale: 1 }}
            animate={{ opacity: 0, scale: 0, y: -12 }}
            transition={{ duration: p.life / 1000, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: `radial-gradient(circle, #FFD700, #D4AF37)`,
              boxShadow: `0 0 ${p.size * 2}px #FFD700, 0 0 ${p.size * 4}px rgba(212,175,55,0.4)`,
              pointerEvents: 'none',
              zIndex: 9998,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </AnimatePresence>

      {/* Sword Cursor */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            style={{
              position: 'fixed',
              left: pos.x,
              top: pos.y,
              pointerEvents: 'none',
              zIndex: 9999,
              transform: 'translate(-6px, -40px) rotate(-45deg)',
              transformOrigin: 'bottom center',
            }}
          >
            <svg
              width="28"
              height="72"
              viewBox="0 0 28 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Blade glow filter */}
              <defs>
                <filter id="blade-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="blade-grad" x1="14" y1="0" x2="14" y2="52" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="30%" stopColor="#FFD700" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="guard-grad" x1="0" y1="0" x2="28" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8A6F1E" />
                  <stop offset="50%" stopColor="#FFD700" />
                  <stop offset="100%" stopColor="#8A6F1E" />
                </linearGradient>
                <linearGradient id="handle-grad" x1="0" y1="0" x2="8" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#5A4010" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#5A4010" />
                </linearGradient>
              </defs>

              {/* Blade tip */}
              <path
                d="M14 0 L16.5 10 L14 8 L11.5 10 Z"
                fill="url(#blade-grad)"
                filter="url(#blade-glow)"
              />
              {/* Blade body */}
              <path
                d="M11 8 L14 6 L17 8 L16.5 42 L14 44 L11.5 42 Z"
                fill="url(#blade-grad)"
                filter="url(#blade-glow)"
              />
              {/* Blade edge highlight */}
              <line x1="14" y1="2" x2="14" y2="42" stroke="white" strokeWidth="0.5" strokeOpacity="0.5" />

              {/* Guard — horizontal bar */}
              <rect x="4" y="42" width="20" height="3.5" rx="1" fill="url(#guard-grad)" />
              {/* Guard side ornaments */}
              <circle cx="4" cy="43.75" r="2" fill="#D4AF37" />
              <circle cx="24" cy="43.75" r="2" fill="#D4AF37" />

              {/* Handle wrapping */}
              <rect x="11" y="45.5" width="6" height="18" rx="1" fill="url(#handle-grad)" />
              {/* Handle wrap lines */}
              <line x1="11" y1="49" x2="17" y2="49" stroke="#FFD700" strokeWidth="0.8" strokeOpacity="0.6" />
              <line x1="11" y1="53" x2="17" y2="53" stroke="#FFD700" strokeWidth="0.8" strokeOpacity="0.6" />
              <line x1="11" y1="57" x2="17" y2="57" stroke="#FFD700" strokeWidth="0.8" strokeOpacity="0.6" />
              <line x1="11" y1="61" x2="17" y2="61" stroke="#FFD700" strokeWidth="0.8" strokeOpacity="0.6" />

              {/* Pommel */}
              <path d="M10.5 63.5 L14 63 L17.5 63.5 L16 68 L14 69 L12 68 Z" fill="url(#guard-grad)" />
              <circle cx="14" cy="65" r="2" fill="#FFD700" opacity="0.9" />
            </svg>

            {/* Blade glow behind */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 4,
                height: 44,
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.8), rgba(255,215,0,0.4), transparent)',
                borderRadius: 2,
                filter: 'blur(4px)',
                zIndex: -1,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
