'use client'

import { useEffect, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { useSearchParams, useRouter } from 'next/navigation'
import CustomCalendar from '@/components/CustomCalendar'

declare global {
  interface Window { fbq?: (...args: any[]) => void }
}

function ThankYouContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const name = searchParams.get('name') || ''
  const email = searchParams.get('email') || ''
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'Lead')
    }
  }, [])

  const handleBookingComplete = async (date: string, time: string) => {
    setSubmitting(true)
    
    try {
      // Get all form data from URL params
      const company = searchParams.get('company') || ''
      const phone = searchParams.get('phone') || ''
      const services = searchParams.get('services') || ''
      const brandLink = searchParams.get('brandLink') || ''
      const source = searchParams.get('source') || ''

      // Format date properly to avoid timezone issues
      const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-CA') // YYYY-MM-DD format

      console.log('Submitting booking:', { date: formattedDate, time, name, email })

      // Submit complete data with booking info to Google Sheets
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          services: services.split(',').filter(Boolean),
          brandLink,
          source,
          bookingDate: formattedDate,
          bookingTime: time,
        }),
      })

      const result = await response.json()
      console.log('Booking response:', result)

      if (response.ok) {
        // Redirect to final thank you page with original date string
        router.push(`/thank-you-scheduled?date=${formattedDate}&time=${encodeURIComponent(time)}`)
      } else {
        alert('Something went wrong. Please try again.')
        setSubmitting(false)
      }
    } catch (error) {
      console.error('Booking error:', error)
      alert('Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">

      {/* Header */}
      <div className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors">
          ← Back to home
        </Link>
        <span className="text-xs text-gray-600">Step 1 of 2</span>
      </div>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">

        {/* Success message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(229,62,62,0.15)', border: '1px solid rgba(229,62,62,0.3)' }}>
              <CheckCircle size={20} style={{ color: '#e53e3e' }} />
            </div>
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#e53e3e' }}>Form Received</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
            {name ? `Thanks, ${name.split(' ')[0]}.` : "We've got your details."}<br />
            <span style={{ color: '#e53e3e' }}>Now let's find a time.</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto">
            Pick a date and time below that works for you. It's a no-obligation, 30-minute call — no pitch, just a conversation.
          </p>
        </motion.div>

        {/* Custom Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <CustomCalendar 
            onBookingComplete={handleBookingComplete}
            userName={name}
          />
        </motion.div>

      </div>
    </div>
  )
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  )
}
