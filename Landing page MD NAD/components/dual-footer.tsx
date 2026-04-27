'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function ChineseVectorPattern({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="neon-gold">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Corner cloud scrolls */}
          <g filter="url(#neon-gold)" opacity="0.85">
            {/* Top-left cloud scroll */}
            <path d="M0,0 Q30,15 60,0 Q45,30 30,20 Q15,40 0,30 Z" stroke="#FFD700" strokeWidth="1.2" fill="none" />
            <path d="M0,30 Q20,50 0,70" stroke="#D4AF37" strokeWidth="0.8" fill="none" />
            <path d="M60,0 Q80,20 60,40" stroke="#D4AF37" strokeWidth="0.8" fill="none" />

            {/* Top-right cloud scroll */}
            <path d="M100%,0 Q calc(100% - 30px),15 calc(100% - 60px),0 Q calc(100% - 45px),30 calc(100% - 30px),20 Q calc(100% - 15px),40 100%,30 Z" stroke="#FFD700" strokeWidth="1.2" fill="none" />

            {/* Bottom cloud scrolls */}
            <path d="M0,100% Q30,calc(100% - 15px) 60,100% Q45,calc(100% - 30px) 30,calc(100% - 20px) Q15,calc(100% - 40px) 0,calc(100% - 30px) Z" stroke="#FFD700" strokeWidth="1.2" fill="none" />
            <path d="M100%,100% Q calc(100% - 30px),calc(100% - 15px) calc(100% - 60px),100% Q calc(100% - 45px),calc(100% - 30px) calc(100% - 30px),calc(100% - 20px) Q calc(100% - 15px),calc(100% - 40px) 100%,calc(100% - 30px) Z" stroke="#FFD700" strokeWidth="1.2" fill="none" />

            {/* Center diamond lattice */}
            <path d="M50%,20% L60%,40% L50%,60% L40%,40% Z" stroke="#D4AF37" strokeWidth="0.8" fill="none" />
            <path d="M50%,10% L65%,40% L50%,70% L35%,40% Z" stroke="#D4AF37" strokeWidth="0.5" fill="none" opacity="0.5" />

            {/* Flowing lines */}
            <path d="M0,50% Q25%,30% 50%,50% Q75%,70% 100%,50%" stroke="#D4AF37" strokeWidth="0.6" fill="none" opacity="0.4" />
            <path d="M0,40% Q25%,60% 50%,40% Q75%,20% 100%,40%" stroke="#D4AF37" strokeWidth="0.4" fill="none" opacity="0.3" />
          </g>
        </motion.svg>
      )}
    </AnimatePresence>
  )
}

function ContactIcons({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="flex gap-5 mt-6 justify-center"
        >
          {/* Zalo icon */}
          <a
            href="#"
            className="flex flex-col items-center gap-1.5 group"
          >
            <div
              className="w-12 h-12 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                border: '1.5px solid rgba(212,175,55,0.6)',
                borderRadius: 8,
                background: 'rgba(10,2,20,0.8)',
                boxShadow: '0 0 12px rgba(212,175,55,0.2)',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="48" rx="10" fill="none" />
                <text x="24" y="32" textAnchor="middle" fill="#D4AF37" fontSize="18" fontFamily="Cinzel, serif" fontWeight="700">Z</text>
                <text x="24" y="32" textAnchor="middle" fill="#FFD700" fontSize="18" fontFamily="Cinzel, serif" fontWeight="700" opacity="0.5" dx="0" dy="0">Z</text>
              </svg>
            </div>
            <span
              className="text-xs font-sans"
              style={{ color: 'rgba(212,175,55,0.7)', letterSpacing: '0.15em' }}
            >
              Zalo
            </span>
          </a>

          {/* Facebook icon */}
          <a
            href="#"
            className="flex flex-col items-center gap-1.5 group"
          >
            <div
              className="w-12 h-12 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                border: '1.5px solid rgba(212,175,55,0.6)',
                borderRadius: 8,
                background: 'rgba(10,2,20,0.8)',
                boxShadow: '0 0 12px rgba(212,175,55,0.2)',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span
              className="text-xs font-sans"
              style={{ color: 'rgba(212,175,55,0.7)', letterSpacing: '0.15em' }}
            >
              Facebook
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function DualFooter() {
  const [hoveredSide, setHoveredSide] = useState<'nexus' | 'mdnad' | null>(null)
  const [clickedSide, setClickedSide] = useState<'nexus' | 'mdnad' | null>(null)

  const handleClick = (side: 'nexus' | 'mdnad') => {
    setClickedSide(prev => prev === side ? null : side)
  }

  return (
    <footer className="relative" style={{ minHeight: 360 }}>
      {/* Top gold divider */}
      <div style={{ height: 1, background: 'linear-gradient(to right, transparent, #D4AF37, transparent)', opacity: 0.3 }} />

      <div className="flex flex-col md:flex-row" style={{ minHeight: 360 }}>
        {/* NAD NEXUS Side */}
        <motion.div
          className="relative flex-1 flex flex-col items-center justify-center py-20 px-8 overflow-hidden"
          style={{
            background: hoveredSide === 'nexus' ? 'rgba(16, 5, 32, 0.95)' : '#0D0320',
            cursor: 'pointer',
            transition: 'background 0.4s ease',
          }}
          onMouseEnter={() => setHoveredSide('nexus')}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => handleClick('nexus')}
        >
          <ChineseVectorPattern visible={hoveredSide === 'nexus'} />

          {/* Vertical gold divider line (desktop) */}
          <div
            className="hidden md:block absolute right-0 top-12 bottom-12"
            style={{ width: 1, background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.3), transparent)' }}
          />

          <div className="relative z-10 text-center">
            <p
              className="text-xs font-sans tracking-widest mb-3"
              style={{ color: 'rgba(212,175,55,0.5)', letterSpacing: '0.4em' }}
            >
              FOR BRANDS & AGENCIES
            </p>
            <h3
              className="font-sans font-bold mb-2"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                color: '#F5F0E8',
                letterSpacing: '-0.01em',
              }}
            >
              NAD NEXUS
            </h3>
            <p
              className="font-serif max-w-xs mx-auto mb-6"
              style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.9rem', lineHeight: 1.8 }}
            >
              Commission elite DI and post-production work for your next campaign.
            </p>

            <motion.div
              animate={{
                boxShadow: hoveredSide === 'nexus'
                  ? '0 0 30px rgba(212,175,55,0.5), 0 0 60px rgba(212,175,55,0.2)'
                  : '0 0 10px rgba(212,175,55,0.2)',
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-sans tracking-widest uppercase"
              style={{
                border: '1px solid rgba(212,175,55,0.6)',
                color: '#D4AF37',
                borderRadius: 2,
                transition: 'all 0.3s ease',
              }}
            >
              <span>{clickedSide === 'nexus' ? 'Choose Contact' : 'Work With Us'}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </motion.div>

            <ContactIcons visible={clickedSide === 'nexus'} />
          </div>
        </motion.div>

        {/* MD NAD Side */}
        <motion.div
          className="relative flex-1 flex flex-col items-center justify-center py-20 px-8 overflow-hidden"
          style={{
            background: hoveredSide === 'mdnad' ? 'rgba(20, 8, 36, 0.95)' : '#0A0214',
            cursor: 'pointer',
            transition: 'background 0.4s ease',
          }}
          onMouseEnter={() => setHoveredSide('mdnad')}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => handleClick('mdnad')}
        >
          <ChineseVectorPattern visible={hoveredSide === 'mdnad'} />

          <div className="relative z-10 text-center">
            <p
              className="text-xs font-sans tracking-widest mb-3"
              style={{ color: 'rgba(212,175,55,0.5)', letterSpacing: '0.4em' }}
            >
              FOR STUDENTS & ARTISTS
            </p>
            <h3
              className="font-sans font-bold mb-2"
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                color: '#F5F0E8',
                letterSpacing: '-0.01em',
              }}
            >
              MD NAD
            </h3>
            <p
              className="font-serif max-w-xs mx-auto mb-6"
              style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.9rem', lineHeight: 1.8 }}
            >
              Enroll in the academy. Master the art of light, color, and digital imaging.
            </p>

            <motion.div
              animate={{
                boxShadow: hoveredSide === 'mdnad'
                  ? '0 0 30px rgba(212,175,55,0.5), 0 0 60px rgba(212,175,55,0.2)'
                  : '0 0 10px rgba(212,175,55,0.2)',
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-sans tracking-widest uppercase"
              style={{
                border: '1px solid rgba(212,175,55,0.6)',
                color: '#D4AF37',
                borderRadius: 2,
                transition: 'all 0.3s ease',
              }}
            >
              <span>{clickedSide === 'mdnad' ? 'Choose Contact' : 'Join the Academy'}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6H10M10 6L7 3M10 6L7 9" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </motion.div>

            <ContactIcons visible={clickedSide === 'mdnad'} />
          </div>
        </motion.div>
      </div>

      {/* Bottom strip */}
      <div
        className="py-4 flex items-center justify-center"
        style={{
          borderTop: '1px solid rgba(212,175,55,0.1)',
          background: '#060010',
        }}
      >
        <p
          className="text-xs font-sans"
          style={{ color: 'rgba(212,175,55,0.3)', letterSpacing: '0.3em' }}
        >
          NAD NEXUS & MD NAD &mdash; MASTER OF LIGHT &mdash; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
