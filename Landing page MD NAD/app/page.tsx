'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import PortfolioMarquee from '@/components/portfolio-marquee'
import ConstellationSection from '@/components/constellation-section'
import AlumniSection from '@/components/alumni-section'
import DualFooter from '@/components/dual-footer'

// Load cursor client-side only (requires window)
const SwordCursor = dynamic(() => import('@/components/sword-cursor'), { ssr: false })

export default function Home() {
  const [activeTab, setActiveTab] = useState<'NAD NEXUS' | 'MD NAD'>('NAD NEXUS')

  return (
    <main
      className="relative"
      style={{ background: '#0A0214', minHeight: '100vh' }}
    >
      <SwordCursor />

      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <HeroSection activeTab={activeTab} />

      <PortfolioMarquee />

      <ConstellationSection />

      <AlumniSection />

      <DualFooter />
    </main>
  )
}
