import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const date = searchParams.get('date')

    if (!date) {
      return NextResponse.json({ success: false, error: 'Date is required' }, { status: 400 })
    }

    const appsScriptUrl = process.env.APPS_SCRIPT_URL
    if (!appsScriptUrl) {
      console.error('APPS_SCRIPT_URL not configured')
      // Return empty booked slots instead of error so calendar still works
      return NextResponse.json({ success: true, bookedSlots: [] })
    }

    // Add timeout to prevent hanging
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000) // 8 second timeout

    try {
      // Fetch booked slots from Google Sheets
      const response = await fetch(
        `${appsScriptUrl}?action=getBookedSlots&date=${encodeURIComponent(date)}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          signal: controller.signal,
          cache: 'no-store',
        }
      )

      clearTimeout(timeoutId)

      if (!response.ok) {
        console.error('Apps Script response not OK:', response.status)
        return NextResponse.json({ success: true, bookedSlots: [] })
      }

      const data = await response.json()
      return NextResponse.json(data)
      
    } catch (fetchError) {
      clearTimeout(timeoutId)
      
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        console.error('Request to Google Sheets timed out')
      } else {
        console.error('Error fetching from Google Sheets:', fetchError)
      }
      
      // Return empty booked slots on error so calendar still works
      return NextResponse.json({ success: true, bookedSlots: [] })
    }

  } catch (error) {
    console.error('Error checking availability:', error)
    // Return empty booked slots instead of error
    return NextResponse.json({ success: true, bookedSlots: [] })
  }
}
