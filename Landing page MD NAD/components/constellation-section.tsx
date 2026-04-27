'use client'

import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Node {
  id: string
  x: number
  y: number
  label: string
  labelVi: string
  skills: string[]
  size: 'main' | 'small'
}

const MAIN_NODES: Node[] = [
  {
    id: 'pre',
    x: 15,
    y: 50,
    label: 'PRE-LIGHT',
    labelVi: 'Thiết Lập Trận Đồ',
    skills: ['Brief decryption', 'System setup', 'Zero-risk backup'],
    size: 'main',
  },
  {
    id: 'onset',
    x: 50,
    y: 20,
    label: 'ON-SET',
    labelVi: 'Thực Chiến Hiện Trường',
    skills: ['Lighting control', 'High-speed Draft Comp', 'Multi-layer Backup'],
    size: 'main',
  },
  {
    id: 'post',
    x: 85,
    y: 50,
    label: 'POST',
    labelVi: 'Post-Production',
    skills: ['High-end Masking', 'Color Correction', 'Node-based Matching'],
    size: 'main',
  },
]

const FLOATING_NODES = [
  { id: 'f1', x: 32, y: 72, label: 'Masking Skills' },
  { id: 'f2', x: 50, y: 78, label: 'Skin Retouch' },
  { id: 'f3', x: 68, y: 72, label: 'Surreal Lighting' },
  { id: 'f4', x: 22, y: 30, label: 'LUT Design' },
  { id: 'f5', x: 78, y: 30, label: 'Node Graph' },
]

const CONNECTIONS = [
  { from: 'pre', to: 'onset' },
  { from: 'onset', to: 'post' },
  { from: 'pre', to: 'post' },
]

function getCoord(nodes: Node[], id: string, svgW: number, svgH: number) {
  const node = nodes.find(n => n.id === id)
  if (!node) return { x: 0, y: 0 }
  return { x: (node.x / 100) * svgW, y: (node.y / 100) * svgH }
}

export default function ConstellationSection() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [svgSize, setSvgSize] = useState({ w: 800, h: 400 })
  const [activeNode, setActiveNode] = useState<string | null>(null)

  useEffect(() => {
    const update = () => {
      if (svgRef.current) {
        const rect = svgRef.current.getBoundingClientRect()
        setSvgSize({ w: rect.width, h: rect.height })
      }
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const activeNodeData = activeNode ? MAIN_NODES.find(n => n.id === activeNode) : null

  return (
    <section
      id="expertise"
      className="py-24 relative overflow-hidden"
      style={{ background: '#080118' }}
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
          DI WORKFLOW
        </p>
        <h2
          className="font-sans text-balance"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            fontWeight: 700,
            color: '#F5F0E8',
          }}
        >
          Constellation Expertise
        </h2>
        <p
          className="font-serif mt-3 max-w-md mx-auto"
          style={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.95rem', lineHeight: 1.8 }}
        >
          A complete DI pipeline mapped as a skill tree — from initial brief to final delivery.
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Constellation SVG */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
          style={{ height: 420 }}
        >
          <svg
            ref={svgRef}
            width="100%"
            height="420"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0"
          >
            <defs>
              <filter id="node-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="line-glow" x="-20%" y="-200%" width="140%" height="500%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background star dust */}
            {Array.from({ length: 40 }).map((_, i) => (
              <circle
                key={i}
                cx={`${Math.random() * 100}%`}
                cy={`${Math.random() * 100}%`}
                r={Math.random() * 1.2 + 0.3}
                fill="#D4AF37"
                opacity={Math.random() * 0.4 + 0.1}
                style={{ animation: `star-twinkle ${2 + Math.random() * 3}s ease-in-out infinite`, animationDelay: `${Math.random() * 3}s` }}
              />
            ))}

            {/* Connection lines */}
            {CONNECTIONS.map((conn) => {
              const from = getCoord(MAIN_NODES, conn.from, svgSize.w, svgSize.h === 420 ? 420 : svgSize.h)
              const to = getCoord(MAIN_NODES, conn.to, svgSize.w, svgSize.h === 420 ? 420 : svgSize.h)
              return (
                <line
                  key={`${conn.from}-${conn.to}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                  strokeOpacity="0.6"
                  filter="url(#line-glow)"
                  style={{ animation: 'line-pulse 3s ease-in-out infinite' }}
                />
              )
            })}

            {/* Lines to floating nodes */}
            {FLOATING_NODES.map((fn) => {
              // Connect each floating to nearest main
              const nearest = MAIN_NODES.reduce((a, b) => {
                const da = Math.hypot(a.x - fn.x, a.y - fn.y)
                const db = Math.hypot(b.x - fn.x, b.y - fn.y)
                return da < db ? a : b
              })
              const from = getCoord(MAIN_NODES, nearest.id, svgSize.w, 420)
              const to = { x: (fn.x / 100) * svgSize.w, y: (fn.y / 100) * 420 }
              return (
                <line
                  key={fn.id}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#D4AF37"
                  strokeWidth="0.6"
                  strokeOpacity="0.25"
                  strokeDasharray="4 6"
                />
              )
            })}

            {/* Floating small nodes */}
            {FLOATING_NODES.map((fn, i) => (
              <g key={fn.id} transform={`translate(${(fn.x / 100) * svgSize.w}, ${(fn.y / 100) * 420})`}>
                <circle
                  r="5"
                  fill="#D4AF37"
                  opacity="0.5"
                  style={{
                    animation: `star-twinkle ${2.5 + i * 0.4}s ease-in-out infinite`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                />
                <text
                  textAnchor="middle"
                  y="18"
                  fill="#D4AF37"
                  opacity="0.65"
                  fontSize="9"
                  fontFamily="Cinzel, serif"
                  letterSpacing="0.05em"
                >
                  {fn.label}
                </text>
              </g>
            ))}

            {/* Main Nodes */}
            {MAIN_NODES.map((node) => {
              const cx = (node.x / 100) * svgSize.w
              const cy = (node.y / 100) * 420
              const active = activeNode === node.id
              return (
                <g
                  key={node.id}
                  transform={`translate(${cx}, ${cy})`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveNode(active ? null : node.id)}
                >
                  {/* Outer ring pulse */}
                  <circle
                    r={active ? 40 : 32}
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth={active ? 1.5 : 0.8}
                    opacity={active ? 0.5 : 0.2}
                    style={{ transition: 'all 0.4s ease', animation: 'gold-pulse 3s ease-in-out infinite' }}
                  />
                  {/* Inner ring */}
                  <circle
                    r={active ? 26 : 22}
                    fill={active ? 'rgba(212,175,55,0.15)' : 'rgba(10,2,20,0.8)'}
                    stroke="#D4AF37"
                    strokeWidth={active ? 2 : 1.5}
                    filter="url(#node-glow)"
                    style={{ transition: 'all 0.4s ease' }}
                  />
                  {/* Center dot */}
                  <circle r="5" fill="#FFD700" opacity={active ? 1 : 0.7} />

                  {/* Label above */}
                  <text
                    textAnchor="middle"
                    y="-36"
                    fill="#FFD700"
                    fontSize="10"
                    fontFamily="Cinzel, serif"
                    fontWeight="700"
                    letterSpacing="0.15em"
                    style={{ filter: 'drop-shadow(0 0 6px #D4AF37)' }}
                  >
                    {node.label}
                  </text>
                  {/* Vietnamese label */}
                  <text
                    textAnchor="middle"
                    y="-22"
                    fill="#D4AF37"
                    fontSize="8"
                    fontFamily="EB Garamond, serif"
                    fontStyle="italic"
                    opacity="0.8"
                  >
                    {node.labelVi}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Active node skill popup */}
          {activeNodeData && (
            <motion.div
              key={activeNodeData.id}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2"
              style={{
                background: 'rgba(10,2,20,0.95)',
                border: '1px solid rgba(212,175,55,0.4)',
                borderRadius: 4,
                padding: '12px 24px',
                boxShadow: '0 0 30px rgba(212,175,55,0.15)',
                minWidth: 220,
                textAlign: 'center',
              }}
            >
              <p
                className="text-xs font-sans tracking-widest mb-2"
                style={{ color: '#D4AF37', letterSpacing: '0.25em' }}
              >
                {activeNodeData.label}
              </p>
              {activeNodeData.skills.map(s => (
                <p
                  key={s}
                  className="text-xs font-serif"
                  style={{ color: 'rgba(245,240,232,0.7)', lineHeight: 1.8 }}
                >
                  {s}
                </p>
              ))}
            </motion.div>
          )}
        </motion.div>

        <p
          className="text-center text-xs font-sans mt-4"
          style={{ color: 'rgba(212,175,55,0.4)', letterSpacing: '0.15em' }}
        >
          Click a node to reveal skills
        </p>
      </div>
    </section>
  )
}
