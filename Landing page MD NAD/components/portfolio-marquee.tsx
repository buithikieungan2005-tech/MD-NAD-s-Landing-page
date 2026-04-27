'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const FILTERS = ['All', 'Key Visual', 'TVC/MV', 'Manipulation', 'Poster'] as const
type Filter = typeof FILTERS[number]

interface PortfolioItem {
  id: number
  src: string
  role: string
  brand: string
  project: string
  category: Filter
}

const ITEMS: PortfolioItem[] = [
  { id: 1, src: '/images/portfolio-1.jpg', role: 'DI Supervisor', brand: 'Tiger Beer', project: 'Tet 2025', category: 'TVC/MV' },
  { id: 2, src: '/images/portfolio-2.jpg', role: 'Color Grading', brand: 'Lancôme VN', project: 'Key Visual SS24', category: 'Key Visual' },
  { id: 3, src: '/images/portfolio-3.jpg', role: 'DI & Compositing', brand: 'Sơn Tùng MTP', project: 'Hãy Trao Cho Anh MV', category: 'TVC/MV' },
  { id: 4, src: '/images/portfolio-4.jpg', role: 'Photo Retouching', brand: 'Vinamilk', project: 'Campaign 2024', category: 'Key Visual' },
  { id: 5, src: '/images/portfolio-5.jpg', role: 'Color & DI', brand: 'Heineken', project: 'Silver Can TVC', category: 'TVC/MV' },
  { id: 6, src: '/images/portfolio-6.jpg', role: 'Photo Manipulation', brand: 'Biti\'s Hunter', project: 'Surreal Edition', category: 'Manipulation' },
  { id: 7, src: '/images/portfolio-7.jpg', role: 'Poster Design & DI', brand: 'CGV Vietnam', project: 'Action Blockbuster', category: 'Poster' },
  { id: 8, src: '/images/portfolio-8.jpg', role: 'Beauty Retouching', brand: 'Shiseido VN', project: 'Ambassador 2024', category: 'Manipulation' },
  { id: 9, src: '/images/portfolio-9.jpg', role: 'Product DI', brand: 'Saigon Beer', project: 'Night Campaign', category: 'Key Visual' },
]

function PortfolioCard({ item }: { item: PortfolioItem }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative flex-shrink-0 mx-2"
      style={{ width: 260 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{
          y: hovered ? -15 : 0,
          scale: hovered ? 1.05 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative overflow-hidden"
        style={{
          borderRadius: 4,
          border: hovered ? '1px solid rgba(212,175,55,0.6)' : '1px solid rgba(212,175,55,0.15)',
          boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.6), 0 0 20px rgba(212,175,55,0.2)' : '0 4px 20px rgba(0,0,0,0.4)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        <Image
          src={item.src}
          alt={`${item.brand} — ${item.project}`}
          width={260}
          height={174}
          className="object-cover block"
          style={{ aspectRatio: '3/2', display: 'block' }}
        />
        {/* Gold overlay on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(10,2,20,0.6) 0%, transparent 60%)',
          }}
        />
      </motion.div>

      {/* Info text revealed below — always rendered, positioned below card */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
        transition={{ duration: 0.25 }}
        className="pt-2 pb-1"
        style={{ minHeight: 52 }}
      >
        <p
          className="text-xs font-sans"
          style={{ color: 'rgba(212,175,55,0.9)', letterSpacing: '0.05em' }}
        >
          Role: {item.role}
        </p>
        <p
          className="text-xs font-sans"
          style={{ color: 'rgba(245,240,232,0.6)', letterSpacing: '0.05em' }}
        >
          Brand: {item.brand}
        </p>
        <p
          className="text-xs font-sans"
          style={{ color: 'rgba(245,240,232,0.5)', letterSpacing: '0.05em' }}
        >
          Project: {item.project}
        </p>
      </motion.div>
    </div>
  )
}

interface MarqueeRowProps {
  items: PortfolioItem[]
  direction: 'left' | 'right'
  speed?: string
}

function MarqueeRow({ items, direction, speed = '40s' }: MarqueeRowProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)

  const doubled = [...items, ...items]

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true
    startX.current = e.pageX - (trackRef.current?.offsetLeft || 0)
    scrollLeft.current = trackRef.current?.scrollLeft || 0
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return
    e.preventDefault()
    const x = e.pageX - (trackRef.current.offsetLeft || 0)
    const walk = (x - startX.current) * 2
    trackRef.current.scrollLeft = scrollLeft.current - walk
  }

  const handleMouseUp = () => {
    isDragging.current = false
  }

  return (
    <div
      className="overflow-hidden relative"
      style={{ maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)' }}
    >
      <div
        ref={trackRef}
        className="flex"
        style={{
          animation: direction === 'left'
            ? `marquee-left ${speed} linear infinite`
            : `marquee-right ${speed} linear infinite`,
          willChange: 'transform',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {doubled.map((item, i) => (
          <PortfolioCard key={`${item.id}-${i}`} item={item} />
        ))}
      </div>
    </div>
  )
}

export default function PortfolioMarquee() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')

  const rows = [
    ITEMS.slice(0, 4),
    ITEMS.slice(3, 7),
    ITEMS.slice(6, 9).concat(ITEMS.slice(0, 2)),
  ]

  return (
    <section
      id="portfolio"
      className="py-24 overflow-hidden"
      style={{ background: '#0A0214' }}
    >
      <div className="max-w-7xl mx-auto px-6 mb-12">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p
            className="text-xs font-sans tracking-widest mb-3"
            style={{ color: '#D4AF37', letterSpacing: '0.4em' }}
          >
            SELECTED WORKS
          </p>
          <h2
            className="font-sans text-balance"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 700,
              color: '#F5F0E8',
              letterSpacing: '-0.01em',
            }}
          >
            The Portfolio
          </h2>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center"
        >
          {FILTERS.map((f) => {
            const active = activeFilter === f
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="relative px-5 py-2 text-xs font-sans tracking-widest uppercase transition-all duration-300"
                style={{
                  color: active ? '#0A0214' : 'rgba(212,175,55,0.7)',
                  background: active ? 'linear-gradient(135deg, #D4AF37, #FFD700)' : 'transparent',
                  border: active ? 'none' : '1px solid rgba(212,175,55,0.3)',
                  borderRadius: 2,
                  boxShadow: active ? '0 0 20px rgba(255,215,0,0.4)' : 'none',
                  fontWeight: active ? 700 : 400,
                }}
              >
                {f}
              </button>
            )
          })}
        </motion.div>
      </div>

      {/* Three Marquee Rows */}
      <div className="flex flex-col gap-6">
        <MarqueeRow items={rows[0]} direction="left" speed="35s" />
        <MarqueeRow items={rows[1]} direction="right" speed="45s" />
        <MarqueeRow items={rows[2]} direction="left" speed="38s" />
      </div>
    </section>
  )
}
