/**
 * SPIRAL UP DIGITAL — Google Sheets Integration (UPDATED WITH BOOKING SLOTS)
 * 
 * HOW TO UPDATE:
 * 1. Open your Google Sheet:
 *    https://docs.google.com/spreadsheets/d/15MuUMr4KyyEwnivMWob8dMnFCrl0av-YBL4fyQlt8pI/edit
 * 2. Click Extensions > Apps Script
 * 3. Replace ALL existing code with this entire file
 * 4. Click Save (Ctrl+S)
 * 5. Click Deploy > Manage Deployments > Edit (pencil icon)
 * 6. Version: New Version
 * 7. Click Deploy
 */

const SHEET_NAME = 'Sheet1'

const HEADERS = [
  'Timestamp',
  'Name',
  'Company',
  'Email',
  'Phone',
  'Services',
  'Brand Link',
  'Source',
  'Date',
  'Time',
]

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getActiveSheet()

    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS)
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
      sheet.setFrozenRows(1)
    }

    const data = JSON.parse(e.postData.contents)
    const action = data.action || 'submit'

    // Handle different actions
    if (action === 'checkAvailability') {
      return checkAvailability(sheet, data.date, data.time)
    } else if (action === 'getBookedSlots') {
      return getBookedSlots(sheet, data.date)
    } else {
      // Regular form submission
      sheet.appendRow([
        new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        data.name || '',
        data.company || '',
        data.email || '',
        "'" + (data.phone || ''),
        Array.isArray(data.services) ? data.services.join(', ') : (data.services || ''),
        data.brandLink || '',
        data.source || 'Website',
        data.bookingDate || '',
        data.bookingTime || '',
      ])

      return ContentService
        .createTextOutput(JSON.stringify({ success: true }))
        .setMimeType(ContentService.MimeType.JSON)
    }

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getActiveSheet()
    
    const action = e.parameter.action
    
    if (action === 'getBookedSlots') {
      const date = e.parameter.date
      return getBookedSlots(sheet, date)
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: 'Invalid action' }))
      .setMimeType(ContentService.MimeType.JSON)
      
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
  }
}

function getBookedSlots(sheet, date) {
  const data = sheet.getDataRange().getValues()
  const headers = data[0]
  const dateIndex = headers.indexOf('Date')
  const timeIndex = headers.indexOf('Time')
  
  Logger.log('Looking for date: "' + date + '"')
  Logger.log('Date column index: ' + dateIndex)
  Logger.log('Time column index: ' + timeIndex)
  
  const bookedSlots = []
  
  for (let i = 1; i < data.length; i++) {
    const row = data[i]
    let rowDate = row[dateIndex]
    let rowTime = row[timeIndex]
    
    // Skip empty rows
    if (!rowDate || !rowTime) continue
    
    // Convert date to YYYY-MM-DD format if it's a Date object
    if (rowDate instanceof Date) {
      const year = rowDate.getFullYear()
      const month = String(rowDate.getMonth() + 1).padStart(2, '0')
      const day = String(rowDate.getDate()).padStart(2, '0')
      rowDate = year + '-' + month + '-' + day
    } else {
      // It's already a string, just trim it
      rowDate = String(rowDate).trim()
    }
    
    // Trim the time string
    rowTime = String(rowTime).trim()
    
    Logger.log('Row ' + i + ' - Date: "' + rowDate + '", Time: "' + rowTime + '"')
    Logger.log('Date match: "' + rowDate + '" === "' + date + '" = ' + (rowDate === date))
    
    if (rowDate === date) {
      bookedSlots.push(rowTime)
      Logger.log('✓ Added booked slot: "' + rowTime + '"')
    }
  }
  
  Logger.log('=== Final booked slots: ' + JSON.stringify(bookedSlots) + ' ===')
  
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, bookedSlots: bookedSlots }))
    .setMimeType(ContentService.MimeType.JSON)
}

function checkAvailability(sheet, date, time) {
  const data = sheet.getDataRange().getValues()
  const headers = data[0]
  const dateIndex = headers.indexOf('Date')
  const timeIndex = headers.indexOf('Time')
  
  for (let i = 1; i < data.length; i++) {
    const row = data[i]
    let rowDate = row[dateIndex]
    const rowTime = String(row[timeIndex]).trim()
    
    // Convert date to YYYY-MM-DD format if it's a Date object
    if (rowDate instanceof Date) {
      const year = rowDate.getFullYear()
      const month = String(rowDate.getMonth() + 1).padStart(2, '0')
      const day = String(rowDate.getDate()).padStart(2, '0')
      rowDate = year + '-' + month + '-' + day
    } else {
      rowDate = String(rowDate).trim()
    }
    
    if (rowDate === date && rowTime === time) {
      return ContentService
        .createTextOutput(JSON.stringify({ success: true, available: false }))
        .setMimeType(ContentService.MimeType.JSON)
    }
  }
  
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, available: true }))
    .setMimeType(ContentService.MimeType.JSON)
}

// Test function — run this in Apps Script editor to verify setup
function testSubmit() {
  const mockEvent = {
    postData: {
      contents: JSON.stringify({
        name: 'Test User',
        company: 'Test Company',
        email: 'test@example.com',
        phone: '+91 99999 99999',
        services: ['Performance Marketing', 'Reels & Ad Generation'],
        brandLink: 'https://instagram.com/test',
        source: 'OurWork Section',
        bookingDate: '2024-12-05',
        bookingTime: '2:00 PM',
      }),
    },
  }
  const result = doPost(mockEvent)
  Logger.log(result.getContent())
}
