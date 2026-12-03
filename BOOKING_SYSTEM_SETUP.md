# Custom Booking Calendar System - Setup Instructions

## ✅ What's Been Built

A complete custom booking calendar system that replaces Calendly with:

1. **Custom Calendar Component** - Date and time slot picker
2. **Timezone Support** - Automatically converts IST times to user's timezone
3. **Availability Checking** - Blocks already-booked slots
4. **Google Sheets Integration** - All bookings saved with date and time
5. **Updated Flow** - Form → Calendar Selection → Confirmation

---

## 🔧 Setup Steps (IMPORTANT - DO THIS FIRST!)

### Step 1: Update Google Apps Script

1. Open your Google Sheet:
   https://docs.google.com/spreadsheets/d/15MuUMr4KyyEwnivMWob8dMnFCrl0av-YBL4fyQlt8pI/edit

2. Click **Extensions** > **Apps Script**

3. **Delete ALL existing code** and paste the entire code from:
   `.kiro/google-apps-script-updated.js`

4. Click **Save** (Ctrl+S)

5. Click **Deploy** > **Manage Deployments**

6. Click the **Edit** button (pencil icon) on your existing deployment

7. Select **New Version** in the dropdown

8. Click **Deploy**

9. Copy the Web App URL (it should be the same as before)

10. Verify it matches your `.env.local` file:
    ```
    APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
    ```

### Step 2: Update Google Sheet Columns

Your sheet now needs two additional columns:

**Current columns:**
- Timestamp
- Name  
- Company
- Email
- Phone
- Services
- Brand Link
- Source

**Add these columns:**
- **Column I:** Booking Date
- **Column J:** Booking Time

The Apps Script will automatically add these headers when the first booking is submitted.

---

## 📅 Booking Configuration

### Time Slots (All in IST)
- **Start:** 2:00 PM
- **End:** 8:30 PM
- **Interval:** 30 minutes
- **Days:** All days (Mon-Sun)
- **Slots per day:** 14 slots

### Timezone Support
- Times displayed in IST for Indian users
- Automatically converts to user's local timezone for international visitors
- Shows timezone indicator when different from IST

### Availability Rules
- ✅ Users can book same-day appointments
- ✅ Slots are blocked once booked (no double-booking)
- ✅ Calendar shows next 2-3 months
- ❌ Past dates are disabled

---

## 🔄 Updated User Flow

### Old Flow:
1. User fills form
2. Redirects to Calendly iframe
3. Manual confirmation

### New Flow:
1. User fills booking form
2. → `/thank-you` page with **custom calendar**
3. User selects date and time
4. System checks availability
5. User confirms booking
6. → `/thank-you-scheduled` with booking confirmation
7. **All data** (form + booking) saved to Google Sheet

---

## 📊 Google Sheet Data Structure

Each submission will now include:

```
Timestamp: 3/12/2026, 04:22 pm
Name: John Doe
Company: Acme Inc
Email: john@acme.com
Phone: +91 99999 99999
Services: Reels & Ad Generation, Performance Marketing
Brand Link: https://instagram.com/acme
Source: Website
Booking Date: 2026-12-05
Booking Time: 2:30 PM
```

---

## 🎨 Features

### Calendar Component
- Month navigation (previous/next)
- Visual date selection
- Disabled dates for past days
- Selected date highlighting

### Time Slots
- Grid layout for easy scanning
- Real-time availability checking
- Booked slots are grayed out and disabled
- Selected slot highlighting
- Clock icons for visual clarity

### Timezone Conversion
- Automatic detection of user's timezone
- IST times converted to local time
- Timezone label shown when different
- Example: "2:00 PM IST" → "10:30 AM EST" for US users

---

## 🧪 Testing

1. Fill out the booking form at `/book-a-call`
2. Submit and verify redirect to `/thank-you` 
3. Select a date on the calendar
4. Check that time slots appear
5. Select a time slot
6. Click "Confirm Booking"
7. Verify redirect to `/thank-you-scheduled` with date/time shown
8. Check Google Sheet for the new row with booking data

### Test Multiple Bookings
1. Book a slot (e.g., Dec 5 at 2:00 PM)
2. Try to book the same slot again
3. Verify it shows as "(Booked)" and is disabled

---

## 🔍 Troubleshooting

### "Apps Script URL not configured" error
- Check `.env.local` has `APPS_SCRIPT_URL=...`
- Restart your dev server after adding it

### Time slots not loading
- Open browser console
- Check for API errors
- Verify Google Apps Script is deployed correctly
- Test the script directly in Apps Script editor

### Booked slots not blocking
- Verify the Apps Script has the updated code
- Check that "Booking Date" and "Booking Time" columns exist
- Clear browser cache and try again

### Timezone not converting
- This is normal for IST users (no conversion needed)
- For testing, use a VPN or browser timezone changer

---

## 📝 Files Changed

### New Files:
- `components/CustomCalendar.tsx` - Main calendar component
- `app/api/check-availability/route.ts` - API to check booked slots
- `.kiro/google-apps-script-updated.js` - Updated Apps Script

### Modified Files:
- `app/thank-you/page.tsx` - Now shows custom calendar
- `app/thank-you-scheduled/page.tsx` - Shows booking confirmation
- `app/book-a-call/page.tsx` - Passes data via URL params

---

## 🚀 Next Steps

1. **Update the Google Apps Script** (Step 1 above) ⚠️ CRITICAL
2. Test the entire flow
3. Verify bookings appear in Google Sheet
4. Deploy to Vercel
5. Remove old Calendly references if any

---

## 💡 Future Enhancements (Optional)

- Email confirmation to users
- SMS reminders
- Calendar invite (ICS file)
- Admin dashboard to manage bookings
- Reschedule functionality
- Different durations (15min, 30min, 60min options)
- Blackout dates/holidays
- Multiple team members with separate calendars

---

## Need Help?

If something isn't working:
1. Check the console for errors
2. Verify the Apps Script is updated and deployed
3. Check that all environment variables are set
4. Restart the dev server
5. Clear browser cache

The system is now ready to use once you update the Google Apps Script! 🎉
