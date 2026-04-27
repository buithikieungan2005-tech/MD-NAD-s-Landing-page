'use client'

import { motion } from 'framer-motion'

interface HeroSectionProps {
  activeTab: 'NAD NEXUS' | 'MD NAD'
}

const content = {
  'NAD NEXUS': {
    subtitle: 'DI SUPERVISOR STUDIO',
    title: 'Thiết Kế Ánh Sáng',
    titleEn: 'Master of Light & Shadow',
    desc: 'Where ancient aesthetics meet bleeding-edge digital imaging. We command light, color, and perception to craft cinematic realities that transcend the ordinary.',
    tags: ['Color Grading', 'DI Pipeline', 'On-Set Supervision'],
  },
  'MD NAD': {
    subtitle: 'DIGITAL IMAGING ACADEMY',
    title: 'Truyền Thừa Kỹ Nghệ',
    titleEn: 'Elite Training Program',
    desc: 'Forge your craft under the guidance of a master. A rigorous curriculum built from real-world production experience across top-tier Vietnamese and international brands.',
    tags: ['Mentorship', 'Photo Manipulation', 'Color Science'],
  },
}

// Background decorative Chinese-inspired vector pattern
function ChinesePattern({ opacity = 0.06 }: { opacity?: number }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <pattern id="chinese-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          {/* Corner flourishes */}
          <path d="M0,0 Q10,10 0,20 Q10,10 20,0" stroke="#D4AF37" strokeWidth="0.6" fill="none" />
          <path d="M80,0 Q70,10 80,20 Q70,10 60,0" stroke="#D4AF37" strokeWidth="0.6" fill="none" />
          <path d="M0,80 Q10,70 0,60 Q10,70 20,80" stroke="#D4AF37" strokeWidth="0.6" fill="none" />
          <path d="M80,80 Q70,70 80,60 Q70,70 60,80" stroke="#D4AF37" strokeWidth="0.6" fill="none" />
          {/* Center diamond */}
          <polygon points="40,30 50,40 40,50 30,40" stroke="#D4AF37" strokeWidth="0.4" fill="none" />
          {/* Subtle lines */}
          <line x1="40" y1="0" x2="40" y2="30" stroke="#D4AF37" strokeWidth="0.3" />
          <line x1="40" y1="50" x2="40" y2="80" stroke="#D4AF37" strokeWidth="0.3" />
          <line x1="0" y1="40" x2="30" y2="40" stroke="#D4AF37" strokeWidth="0.3" />
          <line x1="50" y1="40" x2="80" y2="40" stroke="#D4AF37" strokeWidth="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#chinese-grid)" />
    </svg>
  )
}

export default function HeroSection({ activeTab }: HeroSectionProps) {
  const c = content[activeTab]

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ padding: '120px 24px 80px' }}
    >
      <ChinesePattern opacity={0.05} />

      {/* Radial glow behind content */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      {/* Subtitle */}
      <motion.p
        key={`${activeTab}-sub`}
        initial={{ opacity: 0, letterSpacing: '0.6em' }}
        animate={{ opacity: 1, letterSpacing: '0.4em' }}
        transition={{ duration: 0.8 }}
        className="text-xs font-sans font-semibold mb-6"
        style={{ color: '#D4AF37', textShadow: '0 0 12px rgba(212,175,55,0.6)' }}
      >
        {c.subtitle}
      </motion.p>

      {/* Gold decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mb-8 flex items-center gap-4"
      >
        <div style={{ height: 1, width: 60, background: 'linear-gradient(to right, transparent, #D4AF37)' }} />
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <polygon points="8,0 16,8 8,16 0,8" fill="#D4AF37" opacity="0.8" />
          <polygon points="8,3 13,8 8,13 3,8" fill="#0A0214" />
          <polygon points="8,5 11,8 8,11 5,8" fill="#D4AF37" opacity="0.5" />
        </svg>
        <div style={{ height: 1, width: 60, background: 'linear-gradient(to left, transparent, #D4AF37)' }} />
      </motion.div>

      {/* Vietnamese title */}
      <motion.h1
        key={`${activeTab}-title`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="font-sans text-balance"
        style={{
          fontSize: 'clamp(2.5rem, 8vw, 6rem)',
          fontWeight: 900,
          lineHeight: 1.05,
          color: '#F5F0E8',
          textShadow: '0 0 40px rgba(212,175,55,0.2)',
          letterSpacing: '-0.02em',
          marginBottom: '0.4rem',
        }}
      >
        {c.title}
      </motion.h1>

      {/* English title */}
      <motion.h2
        key={`${activeTab}-titleEn`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="font-sans text-balance mb-8"
        style={{
          fontSize: 'clamp(0.9rem, 2.5vw, 1.5rem)',
          fontWeight: 400,
          color: 'rgba(212,175,55,0.7)',
          letterSpacing: '0.15em',
        }}
      >
        {c.titleEn}
      </motion.h2>

      {/* Description */}
      <motion.p
        key={`${activeTab}-desc`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="font-serif text-balance max-w-xl mx-auto mb-10 leading-relaxed"
        style={{
          fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
          color: 'rgba(245, 240, 232, 0.6)',
          lineHeight: 1.8,
        }}
      >
        {c.desc}
      </motion.p>

      {/* Tags */}
      <motion.div
        key={`${activeTab}-tags`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-wrap gap-3 justify-center mb-16"
      >
        {c.tags.map((tag) => (
          <span
            key={tag}
            className="px-4 py-1.5 text-xs font-sans tracking-widest uppercase"
            style={{
              border: '1px solid rgba(212,175,55,0.3)',
              color: 'rgba(212,175,55,0.8)',
              borderRadius: 2,
            }}
          >
            {tag}
          </span>
        ))}
      </motion.div>

      {/* Scroll indicator — glowing compass needle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="flex flex-col items-center gap-2"
        style={{ animation: 'scroll-needle 2s ease-in-out infinite' }}
      >
        <span
          className="text-xs font-sans tracking-widest"
          style={{ color: 'rgba(212,175,55,0.5)', letterSpacing: '0.3em' }}
        >
          SCROLL
        </span>
        <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="needle-glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Compass circle */}
          <circle cx="12" cy="12" r="10" stroke="#D4AF37" strokeWidth="1" fill="none" opacity="0.5" />
          {/* North mark */}
          <line x1="12" y1="4" x2="12" y2="8" stroke="#D4AF37" strokeWidth="1.5" />
          {/* Needle pointing down */}
          <path d="M12 14 L9 20 L12 46 L15 20 Z" fill="#D4AF37" filter="url(#needle-glow)" opacity="0.9" />
          <path d="M12 14 L10 18 L12 16 L14 18 Z" fill="#FFD700" />
        </svg>
      </motion.div>
    </section>
  )
}
