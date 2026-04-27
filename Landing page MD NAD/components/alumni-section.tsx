'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const ALUMNI = [
  {
    name: 'Nguyễn Hoàng Minh',
    title: 'DI Colorist',
    company: 'Saigon Media Co.',
    avatar: '/images/alumni-1.jpg',
    quote: 'The program unlocked a completely new dimension in how I see light and color.',
    skills: ['DaVinci Resolve', 'On-Set DI', 'Color Science'],
  },
  {
    name: 'Trần Thị Lan Anh',
    title: 'Senior Retoucher',
    company: 'Agency One Vietnam',
    avatar: '/images/alumni-2.jpg',
    quote: 'I landed my first premium client within 2 weeks of completing the course.',
    skills: ['Beauty Retouching', 'Composite', 'Frequency Separation'],
  },
  {
    name: 'Lê Đức Phúc',
    title: 'Photo Manipulation Artist',
    company: 'Freelance — International',
    avatar: '/images/alumni-3.jpg',
    quote: 'The level of depth in manipulation techniques here is unmatched in Vietnam.',
    skills: ['Photo Manipulation', 'Matte Painting', 'VFX Comp'],
  },
]

function GoldVectorBorder() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top-left corner ornament */}
      <path d="M0,20 L0,0 L20,0" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M0,10 Q8,8 10,0" stroke="#D4AF37" strokeWidth="0.6" fill="none" opacity="0.4" />
      {/* Top-right corner ornament */}
      <path d="M100%,20 L100%,0 L calc(100% - 20px),0" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M100%,10 Q calc(100% - 8px),8 calc(100% - 10px),0" stroke="#D4AF37" strokeWidth="0.6" fill="none" opacity="0.4" />
      {/* Bottom-left corner ornament */}
      <path d="M0,calc(100% - 20px) L0,100% L20,100%" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
      {/* Bottom-right corner ornament */}
      <path d="M100%,calc(100% - 20px) L100%,100% L calc(100% - 20px),100%" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.7" />
    </svg>
  )
}

export default function AlumniSection() {
  return (
    <section
      id="alumni"
      className="py-24 relative"
      style={{ background: '#0A0214' }}
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16 px-6"
      >
        <p
          className="text-xs font-sans tracking-widest mb-3"
          style={{ color: '#D4AF37', letterSpacing: '0.4em' }}
        >
          ELITE STUDENTS
        </p>
        <h2
          className="font-sans text-balance"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            fontWeight: 700,
            color: '#F5F0E8',
          }}
        >
          Alumni of the Order
        </h2>
        <p
          className="font-serif mt-3 max-w-md mx-auto"
          style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.95rem', lineHeight: 1.8 }}
        >
          Those who have trained under the master now command the industry.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {ALUMNI.map((alumni, i) => (
          <motion.div
            key={alumni.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className="relative p-6 flex flex-col"
            style={{
              background: 'rgba(16, 5, 32, 0.8)',
              border: '1px solid rgba(212,175,55,0.25)',
              borderRadius: 4,
              boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
            }}
          >
            {/* Corner vector borders */}
            {/* Top-left */}
            <span
              className="absolute top-0 left-0 pointer-events-none"
              style={{
                width: 20,
                height: 20,
                borderTop: '2px solid #D4AF37',
                borderLeft: '2px solid #D4AF37',
                borderRadius: '0 0 0 0',
                opacity: 0.7,
              }}
            />
            {/* Top-right */}
            <span
              className="absolute top-0 right-0 pointer-events-none"
              style={{
                width: 20,
                height: 20,
                borderTop: '2px solid #D4AF37',
                borderRight: '2px solid #D4AF37',
                opacity: 0.7,
              }}
            />
            {/* Bottom-left */}
            <span
              className="absolute bottom-0 left-0 pointer-events-none"
              style={{
                width: 20,
                height: 20,
                borderBottom: '2px solid #D4AF37',
                borderLeft: '2px solid #D4AF37',
                opacity: 0.7,
              }}
            />
            {/* Bottom-right */}
            <span
              className="absolute bottom-0 right-0 pointer-events-none"
              style={{
                width: 20,
                height: 20,
                borderBottom: '2px solid #D4AF37',
                borderRight: '2px solid #D4AF37',
                opacity: 0.7,
              }}
            />

            {/* Avatar */}
            <div
              className="relative mb-5 flex-shrink-0"
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                border: '2px solid rgba(212,175,55,0.5)',
                boxShadow: '0 0 16px rgba(212,175,55,0.2)',
                overflow: 'hidden',
              }}
            >
              <Image
                src={alumni.avatar}
                alt={alumni.name}
                width={72}
                height={72}
                className="object-cover w-full h-full"
              />
            </div>

            {/* Name & Title */}
            <h3
              className="font-sans font-bold mb-0.5"
              style={{
                fontSize: '1rem',
                color: '#F5F0E8',
                letterSpacing: '0.05em',
              }}
            >
              {alumni.name}
            </h3>
            <p
              className="text-xs font-sans mb-1"
              style={{ color: '#D4AF37', letterSpacing: '0.1em' }}
            >
              {alumni.title}
            </p>
            <p
              className="text-xs font-sans mb-4"
              style={{ color: 'rgba(245,240,232,0.4)', letterSpacing: '0.05em' }}
            >
              {alumni.company}
            </p>

            {/* Gold divider */}
            <div
              className="mb-4"
              style={{ height: 1, background: 'linear-gradient(to right, #D4AF37, transparent)', width: '60%', opacity: 0.4 }}
            />

            {/* Quote */}
            <p
              className="font-serif italic flex-1 mb-5 leading-relaxed"
              style={{
                color: 'rgba(245,240,232,0.65)',
                fontSize: '0.9rem',
                lineHeight: 1.7,
              }}
            >
              &ldquo;{alumni.quote}&rdquo;
            </p>

            {/* Skill tags */}
            <div className="flex flex-wrap gap-1.5">
              {alumni.skills.map(skill => (
                <span
                  key={skill}
                  className="px-2.5 py-0.5 text-xs font-sans"
                  style={{
                    border: '1px solid rgba(212,175,55,0.25)',
                    color: 'rgba(212,175,55,0.7)',
                    borderRadius: 2,
                    fontSize: '0.65rem',
                    letterSpacing: '0.08em',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
