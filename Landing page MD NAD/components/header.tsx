'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface HeaderProps {
  activeTab: 'NAD NEXUS' | 'MD NAD'
  onTabChange: (tab: 'NAD NEXUS' | 'MD NAD') => void
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [connectHovered, setConnectHovered] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
      style={{
        background: scrolled
          ? 'rgba(10, 2, 20, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(212, 175, 55, 0.15)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Left: Logo mark */}
      <div className="flex items-center gap-2">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="16,2 30,9 30,23 16,30 2,23 2,9" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
          <polygon points="16,6 26,11 26,21 16,26 6,21 6,11" stroke="#FFD700" strokeWidth="0.8" fill="none" opacity="0.4" />
          <text x="16" y="20" textAnchor="middle" fill="#D4AF37" fontSize="9" fontFamily="Cinzel, serif" fontWeight="700">N</text>
        </svg>
        <span
          className="text-xs tracking-[0.3em] uppercase font-sans"
          style={{ color: 'rgba(212,175,55,0.6)' }}
        >
          Studio
        </span>
      </div>

      {/* Center: Dual Toggle */}
      <div
        className="flex items-center relative"
        style={{
          border: '1px solid rgba(212,175,55,0.4)',
          borderRadius: 4,
          padding: '2px',
          boxShadow: '0 0 16px rgba(212,175,55,0.15), inset 0 0 16px rgba(212,175,55,0.05)',
        }}
      >
        {(['NAD NEXUS', 'MD NAD'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className="relative px-5 py-1.5 text-xs tracking-[0.25em] uppercase font-sans transition-colors duration-300"
            style={{
              color: activeTab === tab ? '#0A0214' : 'rgba(212,175,55,0.7)',
              zIndex: 1,
            }}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="tab-pill"
                className="absolute inset-0 rounded-sm"
                style={{
                  background: 'linear-gradient(135deg, #D4AF37, #FFD700)',
                  boxShadow: '0 0 20px rgba(255,215,0,0.5)',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 font-sans font-semibold">{tab}</span>
          </button>
        ))}

        {/* Separator */}
        <div
          className="absolute left-1/2 top-2 bottom-2 w-px"
          style={{
            background: 'rgba(212,175,55,0.3)',
            transform: 'translateX(-50%)',
          }}
        />
      </div>

      {/* Right: Connect Button */}
      <button
        onMouseEnter={() => setConnectHovered(true)}
        onMouseLeave={() => setConnectHovered(false)}
        className="relative px-5 py-2 text-xs tracking-[0.3em] uppercase font-sans font-semibold overflow-hidden"
        style={{
          color: connectHovered ? '#0A0214' : '#D4AF37',
          transition: 'color 0.3s ease',
        }}
      >
        {/* Gold border lines */}
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            border: '1px solid rgba(212,175,55,0.5)',
            borderRadius: 2,
          }}
        />
        {/* Top line */}
        <motion.span
          className="absolute top-0 left-0 h-px"
          animate={{ width: connectHovered ? '100%' : '30%' }}
          transition={{ duration: 0.3 }}
          style={{ background: '#FFD700' }}
        />
        {/* Bottom line */}
        <motion.span
          className="absolute bottom-0 right-0 h-px"
          animate={{ width: connectHovered ? '100%' : '30%' }}
          transition={{ duration: 0.3 }}
          style={{ background: '#FFD700' }}
        />
        {/* Fill */}
        <AnimatePresence>
          {connectHovered && (
            <motion.span
              className="absolute inset-0"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                background: 'linear-gradient(90deg, #D4AF37, #FFD700)',
                boxShadow: '0 0 20px rgba(255,215,0,0.4)',
              }}
            />
          )}
        </AnimatePresence>
        <span className="relative z-10">Connect</span>
      </button>
    </motion.header>
  )
}
