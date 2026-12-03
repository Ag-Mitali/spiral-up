'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function FourAngelsVideo() {
  const video1Ref = useRef<HTMLVideoElement>(null)
  const video2Ref = useRef<HTMLVideoElement>(null)
  const [hasPlayedVideo1, setHasPlayedVideo1] = useState(false)
  const [hasPlayedVideo2, setHasPlayedVideo2] = useState(false)

  useEffect(() => {
    const video1 = video1Ref.current
    const video2 = video2Ref.current

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement
          
          if (entry.isIntersecting) {
            // Only autoplay if it hasn't been played before
            if (video === video1 && !hasPlayedVideo1) {
              // Try to play, but catch error if browser blocks it
              video.play().catch((error) => {
                console.log('Autoplay prevented:', error)
                // User will need to click play manually
              })
              setHasPlayedVideo1(true)
            } else if (video === video2 && !hasPlayedVideo2) {
              video.play().catch((error) => {
                console.log('Autoplay prevented:', error)
              })
              setHasPlayedVideo2(true)
            }
          }
        })
      },
      { threshold: 0.5 } // Play when 50% visible
    )

    if (video1) observer.observe(video1)
    if (video2) observer.observe(video2)

    return () => {
      if (video1) observer.unobserve(video1)
      if (video2) observer.unobserve(video2)
    }
  }, [hasPlayedVideo1, hasPlayedVideo2])

  return (
    <section className="py-4 md:py-16 bg-black">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-4xl font-bold text-white mb-6 leading-tight"
        >
          <span className="text-gray-500">....and </span>brand films.
        </motion.h2>
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
          <video
            ref={video1Ref}
            className="w-full h-full object-cover"
            muted
            loop
            playsInline
            controls
            preload="metadata"
          >
            <source src="/videos/4 Angels - Final  4K 5.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Event Kabaadi video */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl bg-gray-900 mt-6">
          <video
            ref={video2Ref}
            className="w-full h-full object-cover"
            muted
            loop
            playsInline
            controls
            preload="metadata"
          >
            <source src="/videos/Event Kabaadi.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}
