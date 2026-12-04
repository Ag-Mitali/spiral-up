'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Link2, Calendar, ChevronLeft, ChevronRight, Info } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const ACCENT = '#C8FF00'

const videos = [
  {
    id: 7,
    brand: 'Krav X Prtn',
    category: 'Food',
    categorySubtext: 'Trending + film making',
    desc: 'High protein meals that fuel performance',
    format: 'Brand film · 30s',
    videoSrc: '/videos/Brand Launch Upscaled new.mp4',
  },
  {
    id: 8,
    brand: 'Luxury Resort',
    category: 'Hospitality',
    categorySubtext: 'Catalogue showcase',
    desc: 'Capturing elegance and world-class service',
    format: 'Brand film · 30s',
    videoSrc: '/videos/hospitality-new.mp4',
  },
  {
    id: 1,
    brand: 'OrthoInsight',
    category: 'Medical',
    categorySubtext: 'Explainer',
    desc: 'Builds trust through clinical authority',
    format: 'Brand reel · 30s',
    videoSrc: '/videos/Types Of Fracture.mp4',
  },
  {
    id: 4,
    brand: 'Asus',
    category: 'Tech',
    categorySubtext: 'Ad (Emotions, Relatability)',
    desc: 'Showcases durability in real-world use',
    format: 'Brand film · 30s',
    videoSrc: '/videos/Asus New.mp4',
  },
  {
    id: 6,
    brand: 'Bastar Farms',
    category: 'FMCG',
    categorySubtext: 'Shock Value',
    desc: 'Highlights real ingredients',
    format: 'Product reel · 18s',
    videoSrc: '/videos/Bastar Tsunami.mp4',
  },
  {
    id: 9,
    brand: 'Couple Dining',
    category: 'Food',
    categorySubtext: 'Lifestyle Ad',
    desc: 'Capturing authentic dining moments',
    format: 'Brand reel · 20s',
    videoSrc: '/videos/Couple reduced.mp4',
  },
  {
    id: 10,
    brand: 'Fitness Studio',
    category: 'Fitness',
    categorySubtext: 'Energy & Movement',
    desc: 'Showcasing strength and dedication',
    format: 'Brand film · 25s',
    videoSrc: '/videos/Gym reduced.mp4',
  },
  {
    id: 11,
    brand: 'Oracura',
    category: 'Healthcare',
    categorySubtext: 'Product Showcase',
    desc: 'Premium healthcare essentials',
    format: 'Product reel · 22s',
    videoSrc: '/videos/Oracura.mp4',
  },
  {
    id: 12,
    brand: 'Burger Restaurant',
    category: 'Food',
    categorySubtext: 'Craving Appeal',
    desc: 'Making food irresistible',
    format: 'Product reel · 18s',
    videoSrc: '/videos/Burger reduced.mp4',
  },
]

function VideoCard({ 
  video, 
  isMobile, 
  isInfoOpen, 
  onToggleInfo 
}: {
  video: typeof videos[0]
  isMobile: boolean
  isInfoOpen?: boolean
  onToggleInfo?: () => void
}) {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setPlaying(true)
    } else {
      videoRef.current.pause()
      setPlaying(false)
    }
  }

  return (
    <div
      className="relative group cursor-pointer flex-shrink-0"
      style={{
        width: isMobile ? '100%' : '260px',
        aspectRatio: '9/16',
      }}
    >
      <div
        className={`relative w-full h-full overflow-hidden transition-all duration-300 rounded-2xl`}
        style={{
          backgroundColor: '#0f0f0f',
          border: '1.5px solid rgba(255,255,255,0.1)',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = ACCENT
          e.currentTarget.style.boxShadow = `0 0 0 1px ${ACCENT}, 0 0 20px rgba(200,255,0,0.25)`
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        {/* Video */}
        {video.videoSrc ? (
          <video
            ref={videoRef}
            src={video.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(160deg, #1c1c1c 0%, #080808 100%)' }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl font-black tracking-tighter select-none" style={{ color: 'rgba(255,255,255,0.03)' }}>
                {video.category.toUpperCase()}
              </span>
            </div>
          </div>
        )}

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)' }}
        />

        {/* Play/Pause control — center, visible on hover or when paused */}
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ backgroundColor: 'rgba(0,0,0,0.55)', border: '1.5px solid rgba(255,255,255,0.25)', backdropFilter: 'blur(4px)' }}
          >
            {playing ? (
              /* Pause icon */
              <div className="flex gap-1">
                <div className="w-1 h-4 rounded-full bg-white" />
                <div className="w-1 h-4 rounded-full bg-white" />
              </div>
            ) : (
              <Play size={18} className="text-white ml-0.5" fill="white" />
            )}
          </div>
        </button>

        {/* Category label — bottom left */}
        <div className="absolute bottom-3 left-3 z-10 flex flex-col gap-1">
          <span
            className="text-xs font-bold tracking-widest uppercase px-2 py-1 rounded-md w-fit"
            style={{ backgroundColor: 'rgba(0,0,0,0.55)', color: ACCENT, backdropFilter: 'blur(4px)' }}
          >
            {video.category}
          </span>
          {video.categorySubtext && (
            <span
              className="text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded-md w-fit"
              style={{ backgroundColor: 'rgba(0,0,0,0.55)', color: '#fff', backdropFilter: 'blur(4px)' }}
            >
              {video.categorySubtext}
            </span>
          )}
        </div>

        {/* Info button — bottom right (desktop only) */}
        {!isMobile && onToggleInfo && (
          <button
            onClick={onToggleInfo}
            className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ 
              backgroundColor: isInfoOpen ? ACCENT : 'rgba(0,0,0,0.55)', 
              border: '1.5px solid rgba(255,255,255,0.25)', 
              backdropFilter: 'blur(4px)' 
            }}
          >
            <Info size={16} className={isInfoOpen ? 'text-black' : 'text-white'} />
          </button>
        )}
      </div>
    </div>
  )
}

export default function OurWork() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [brandLink, setBrandLink] = useState('')
  const [infoOpenIndex, setInfoOpenIndex] = useState<number | null>(null) // Closed by default
  const scrollRef = useRef<HTMLDivElement>(null)
  const desktopScrollRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const handleContinue = () => {
    const encoded = encodeURIComponent(brandLink.trim())
    router.push(`/book-a-call${encoded ? `?brand_link=${encoded}` : ''}`)
  }

  const handleScroll = () => {
    if (!scrollRef.current) return
    const el = scrollRef.current
    const cardWidth = el.offsetWidth
    const index = Math.round(el.scrollLeft / cardWidth)
    setActiveIndex(index)
  }

  const scrollToVideo = (direction: 'left' | 'right') => {
    if (!desktopScrollRef.current) return
    const scrollAmount = 280 // card width + gap
    desktopScrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    })
  }

  return (
    <section className="pt-28 pb-14 md:py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
            If these were on your feed, would you stop scrolling?
          </h2>
          <p className="text-sm md:text-base text-gray-400 mt-2">We create cinematic reels, ads and brand films.</p>
        </motion.div>

        {/* ── MOBILE: snap carousel ── */}
        <div className="lg:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto pb-2"
            style={{
              scrollSnapType: 'x mandatory',
              scrollbarWidth: 'none',
              gap: '12px',
            }}
          >
            {videos.map((video) => (
              <div
                key={video.id}
                style={{
                  scrollSnapAlign: 'center',
                  flex: '0 0 85%',
                  maxWidth: '340px',
                  aspectRatio: '9/16',
                }}
              >
                <VideoCard video={video} isMobile={true} />
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {videos.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  scrollRef.current?.scrollTo({ left: i * (scrollRef.current.offsetWidth * 0.85 + 12), behavior: 'smooth' })
                  setActiveIndex(i)
                }}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === activeIndex ? '20px' : '6px',
                  height: '6px',
                  backgroundColor: i === activeIndex ? ACCENT : 'rgba(255,255,255,0.25)',
                }}
              />
            ))}
          </div>

          {/* Swipe label */}
          <p className="text-center text-xs mt-3 tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Swipe to explore
          </p>
        </div>

        {/* ── DESKTOP: horizontal scrollable with arrows ── */}
        <div className="hidden lg:block relative">
          {/* Left Arrow */}
          <button
            onClick={() => scrollToVideo('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 -ml-5"
            style={{ 
              backgroundColor: 'rgba(0,0,0,0.75)', 
              border: '1.5px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(200,255,0,0.9)'
              e.currentTarget.style.borderColor = ACCENT
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.75)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
            }}
          >
            <ChevronLeft size={20} className="text-white" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scrollToVideo('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 -mr-5"
            style={{ 
              backgroundColor: 'rgba(0,0,0,0.75)', 
              border: '1.5px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(8px)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(200,255,0,0.9)'
              e.currentTarget.style.borderColor = ACCENT
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.75)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
            }}
          >
            <ChevronRight size={20} className="text-white" />
          </button>

          {/* Scrollable container */}
          <div
            ref={desktopScrollRef}
            className="flex gap-5 overflow-x-auto pb-4 mb-12 scrollbar-hide pr-16"
            style={{ 
              scrollBehavior: 'smooth',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            {videos.map((video, index) => (
              <div key={video.id} className="flex-shrink-0 flex items-stretch gap-2">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, transition: { duration: 0.3, ease: 'easeOut' } }}
                  className="relative"
                >
                  <VideoCard 
                    video={video} 
                    isMobile={false} 
                    isInfoOpen={infoOpenIndex === index}
                    onToggleInfo={() => setInfoOpenIndex(infoOpenIndex === index ? null : index)}
                  />
                </motion.div>

                {/* Info Panel - Expands inline */}
                <motion.div
                  initial={false}
                  animate={{
                    width: infoOpenIndex === index ? 208 : 0,
                    opacity: infoOpenIndex === index ? 1 : 0,
                    marginRight: infoOpenIndex === index ? 0 : -8
                  }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="rounded-2xl flex flex-col justify-between overflow-hidden"
                  style={{
                    background: 'linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                    border: infoOpenIndex === index ? '1.5px solid rgba(255,255,255,0.1)' : 'none',
                    backdropFilter: 'blur(12px)',
                    aspectRatio: '9/16'
                  }}
                >
                  <div className="px-5 py-6 h-full flex flex-col justify-between">
                    {/* Top — category */}
                    <div>
                      <span
                        className="inline-block text-xs font-bold tracking-widest uppercase px-2.5 py-1 rounded-md mb-4"
                        style={{ backgroundColor: 'rgba(200,255,0,0.12)', color: ACCENT, border: `1px solid rgba(200,255,0,0.25)` }}
                      >
                        {video.category}
                      </span>
                      <p className="text-white font-bold text-base leading-snug mb-2">{video.brand}</p>
                      <p className="text-xs leading-relaxed" style={{ color: '#9ca3af' }}>{video.desc}</p>
                    </div>

                    {/* Bottom — format */}
                    <div>
                      <div className="h-px w-full mb-4" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />
                      <p className="text-xs font-medium" style={{ color: '#6b7280' }}>{video.format}</p>

                      {/* Decorative accent dot */}
                      <div
                        className="absolute bottom-5 right-5 w-16 h-16 rounded-full opacity-10"
                        style={{ background: `radial-gradient(circle, ${ACCENT}, transparent)` }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Scroll hint */}
          <p className="text-center text-xs tracking-widest uppercase mb-8" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Scroll or use arrows to explore
          </p>
        </div>

        {/* CTA below videos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-10 max-w-lg mx-auto flex flex-col gap-4"
        >
          <p className="text-sm font-semibold text-white text-center">
            Send us your link. We&apos;ll tell you what videos your brand actually needs.
          </p>

          {/* Input + Continue */}
          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center rounded-2xl sm:rounded-full overflow-hidden"
            style={{ border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <div className="flex items-center gap-3 flex-1 px-5">
              <Link2 size={15} style={{ color: '#6b7280', flexShrink: 0 }} />
              <input
                type="url"
                value={brandLink}
                onChange={e => setBrandLink(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleContinue() }}
                placeholder="Instagram or product link"
                className="flex-1 bg-transparent py-4 text-sm text-white placeholder-gray-500 outline-none min-w-0"
              />
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/10 flex-shrink-0" />
            <button
              onClick={handleContinue}
              className="flex items-center justify-center gap-2 px-6 py-4 font-semibold text-sm text-white rounded-b-2xl sm:rounded-r-full sm:rounded-b-none transition-all flex-shrink-0"
              style={{ backgroundColor: '#e53e3e' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#c53030')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#e53e3e')}
            >
              Continue
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Secondary link */}
          <div className="flex justify-center">
            <Link
              href="/book-a-call?source=OurWork — Prefer to Talk"
              className="flex items-center gap-2 text-sm transition-colors duration-200"
              style={{ color: '#6b7280' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f0f0f0')}
              onMouseLeave={e => (e.currentTarget.style.color = '#6b7280')}
            >
              <Calendar size={14} />
              Prefer to talk? Book a call
              <ArrowRight size={13} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
