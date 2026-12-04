'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react'

// Time slots from 2:00 PM to 8:30 PM IST (30-min intervals)
const TIME_SLOTS = [
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM'
]

interface CustomCalendarProps {
  onBookingComplete: (date: string, time: string) => void
}

export default function CustomCalendar({ onBookingComplete }: CustomCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [bookedSlots, setBookedSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Get user's timezone
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const isIST = userTimezone === 'Asia/Kolkata' || userTimezone === 'Asia/Calcutta'

  // Convert IST time to user's timezone
  const convertTime = (istTime: string): string => {
    if (isIST) return istTime
    
    // Parse IST time
    const [time, period] = istTime.split(' ')
    const [hours, minutes] = time.split(':')
    let hour24 = parseInt(hours)
    if (period === 'PM' && hour24 !== 12) hour24 += 12
    if (period === 'AM' && hour24 === 12) hour24 = 0
    
    // Create date in IST
    const istDate = new Date()
    istDate.setHours(hour24, parseInt(minutes), 0, 0)
    
    // Convert to user timezone
    const userTime = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: userTimezone
    }).format(istDate)
    
    return userTime
  }

  // Fetch booked slots for selected date
  useEffect(() => {
    if (!selectedDate) return

    const fetchBookedSlots = async () => {
      setLoading(true)
      setBookedSlots([]) // Clear previous slots immediately
      
      try {
        // Format date as YYYY-MM-DD without timezone conversion
        const year = selectedDate.getFullYear()
        const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
        const day = String(selectedDate.getDate()).padStart(2, '0')
        const dateStr = `${year}-${month}-${day}`
        
        console.log('Fetching booked slots for date:', dateStr)
        
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout
        
        const response = await fetch(`/api/check-availability?date=${dateStr}`, {
          signal: controller.signal,
          cache: 'no-store'
        })
        
        clearTimeout(timeoutId)
        
        if (!response.ok) {
          throw new Error('Failed to fetch availability')
        }
        
        const data = await response.json()
        console.log('Received booked slots:', data)
        
        if (data.success) {
          setBookedSlots(data.bookedSlots || [])
          console.log('Booked slots set to:', data.bookedSlots)
        } else {
          console.error('Error from API:', data.error)
          // Show slots anyway even if check fails
          setBookedSlots([])
        }
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          console.error('Request timeout - showing all slots as available')
        } else {
          console.error('Error fetching booked slots:', error)
        }
        // On error, show all slots as available rather than blocking the user
        setBookedSlots([])
      } finally {
        setLoading(false)
      }
    }

    fetchBookedSlots()
  }, [selectedDate])

  // Generate calendar days
  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const isDateSelectable = (date: Date | null): boolean => {
    if (!date) return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    // Disable Sundays (day 0)
    if (date.getDay() === 0) return false
    
    return date >= today
  }

  const handleDateSelect = (date: Date | null) => {
    if (!date || !isDateSelectable(date)) return
    setSelectedDate(date)
    setSelectedTime(null)
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
  }

  const handleConfirmBooking = async () => {
    if (!selectedDate || !selectedTime) return
    
    setSubmitting(true)
    
    // Format date as YYYY-MM-DD without timezone conversion
    const year = selectedDate.getFullYear()
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
    const day = String(selectedDate.getDate()).padStart(2, '0')
    const dateStr = `${year}-${month}-${day}`
    
    console.log('Confirming booking with date:', dateStr, 'and time:', selectedTime)
    
    onBookingComplete(dateStr, selectedTime)
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const days = getDaysInMonth()

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Calendar Section */}
        <div className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
          {/* Month navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            >
              <ChevronLeft size={16} className="text-white" />
            </button>
            <h3 className="text-lg font-bold text-white">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            >
              <ChevronRight size={16} className="text-white" />
            </button>
          </div>

          {/* Day names */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {dayNames.map(day => (
              <div key={day} className="text-center text-xs font-semibold" style={{ color: '#6b7280' }}>
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((date, index) => {
              const isSelected = date && selectedDate && 
                date.toDateString() === selectedDate.toDateString()
              const isSelectable = isDateSelectable(date)
              const isSunday = date && date.getDay() === 0
              
              return (
                <button
                  key={index}
                  onClick={() => handleDateSelect(date)}
                  disabled={!date || !isSelectable}
                  className="aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed relative"
                  style={{
                    backgroundColor: isSelected ? '#e53e3e' : 'rgba(255,255,255,0.05)',
                    color: isSelected ? '#fff' : isSunday ? '#6b7280' : '#9ca3af',
                    border: isSelected ? '1px solid #e53e3e' : '1px solid transparent',
                  }}
                >
                  {date?.getDate()}
                  {isSunday && date && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full h-px" style={{ backgroundColor: '#6b7280', transform: 'rotate(-45deg)' }} />
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {!isIST && (
            <div className="mt-4 text-xs text-gray-500 flex items-start gap-2">
              <Calendar size={12} className="mt-0.5 flex-shrink-0" />
              <span>Times shown in your timezone ({userTimezone})</span>
            </div>
          )}
        </div>

        {/* Time slots section */}
        <div className="rounded-2xl p-6" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
          {!selectedDate ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <Calendar size={32} className="text-gray-600 mb-3" />
              <p className="text-sm text-gray-500">Select a date to view available times</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h3 className="text-sm font-bold text-white mb-1">
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </h3>
                <p className="text-xs text-gray-500">Select a time slot</p>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-6 h-6 border-2 border-red-500 border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-xs text-gray-500">Checking availability...</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-2">
                  {TIME_SLOTS.map(time => {
                    const isBooked = bookedSlots.includes(time)
                    const isSelected = selectedTime === time
                    const displayTime = convertTime(time)
                    
                    // Check if this is today and if the time has passed
                    const today = new Date()
                    today.setHours(0, 0, 0, 0)
                    const selectedDateOnly = new Date(selectedDate)
                    selectedDateOnly.setHours(0, 0, 0, 0)
                    const isToday = selectedDateOnly.getTime() === today.getTime()
                    
                    let isPastTime = false
                    if (isToday) {
                      // Parse the time slot to check if it's in the past
                      const [timeStr, period] = time.split(' ')
                      const [hours, minutes] = timeStr.split(':')
                      let hour24 = parseInt(hours)
                      if (period === 'PM' && hour24 !== 12) hour24 += 12
                      if (period === 'AM' && hour24 === 12) hour24 = 0
                      
                      const slotTime = new Date()
                      slotTime.setHours(hour24, parseInt(minutes), 0, 0)
                      
                      const now = new Date()
                      isPastTime = slotTime <= now
                    }
                    
                    // Don't show past time slots for today
                    if (isPastTime) return null
                    
                    if (isBooked) {
                      console.log(`Slot ${time} is booked`)
                    }
                    
                    return (
                      <button
                        key={time}
                        onClick={() => !isBooked && handleTimeSelect(time)}
                        disabled={isBooked}
                        className="px-3 py-2.5 rounded-lg text-xs font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        style={{
                          backgroundColor: isSelected ? 'rgba(229,62,62,0.15)' : 'rgba(255,255,255,0.05)',
                          border: `1px solid ${isSelected ? '#e53e3e' : 'rgba(255,255,255,0.08)'}`,
                          color: isSelected ? '#e53e3e' : isBooked ? '#6b7280' : '#fff',
                        }}
                      >
                        <Clock size={12} />
                        {displayTime}
                        {isBooked && <span className="text-[10px]">(Booked)</span>}
                      </button>
                    )
                  })}
                </div>
              )}

              {selectedTime && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={handleConfirmBooking}
                  disabled={submitting}
                  className="w-full mt-6 py-3 rounded-xl font-semibold text-sm text-white transition-all disabled:opacity-50"
                  style={{ backgroundColor: '#e53e3e' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {submitting ? 'Booking...' : `Confirm Booking at ${convertTime(selectedTime)}`}
                </motion.button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
