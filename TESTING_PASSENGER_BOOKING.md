# Testing Guide: Passenger Booking System

## 🚀 Quick Start

### Prerequisites
1. Backend server running on port 5000
2. Frontend server running on port 5173 (or configured port)
3. MySQL database connected and migrated
4. At least one route, bus, driver, and trip created by admin

### Test User Setup
You need these user accounts:
- **Admin**: To create routes, buses, drivers, and trips
- **Passenger**: To test booking functionality

## 📋 Step-by-Step Testing Guide

### PART 1: Admin Setup (Required Before Testing)

#### Step 1: Create Route with District/Taluk
1. Login as Admin
2. Go to **Routes** page
3. Click **"Add Route"**
4. Fill in:
   ```
   Route Name: Bangalore to Mysore Express
   Start Point: Bangalore
   End Point: Mysore
   Start District: Bangalore Urban
   End District: Mysore
   Start Taluk: Bangalore South
   End Taluk: Mysore
   Distance: 150
   Duration: 180
   ```
5. Click **"Create Route"**

#### Step 2: Add Bus Stops to Route
1. On the route you created, click to view details
2. Scroll to **"Manage Bus Stops"** section
3. Click **"Add Stop"**
4. Add first stop:
   ```
   Stop Name: Kengeri Bus Stand
   District: Bangalore Urban
   Taluk: Bangalore South
   (Coordinates will auto-fill)
   ```
5. Add more stops:
   ```
   Stop 2: Ramanagara Bus Stand
   Stop 3: Mandya Bus Stand
   Stop 4: Srirangapatna Bus Stand
   ```

#### Step 3: Create Bus
1. Go to **Buses** page
2. Click **"Add Bus"**
3. Fill in:
   ```
   Bus Number: KA-01-AB-1234
   Capacity: 40
   Model: Volvo Multi-Axle
   License Plate: KA01AB1234
   Status: Active
   ```

#### Step 4: Create Driver Account
1. Go to **Users** page
2. Click **"Add User"**
3. Fill in:
   ```
   Name: Rajesh Kumar
   Email: driver1@ksrtc.com
   Phone: 9876543210
   Role: DRIVER
   Password: driver123
   ```

#### Step 5: Create Trip
1. Go to **Trips** page
2. Click **"Create Trip"**
3. Fill in:
   ```
   Route: Bangalore to Mysore Express
   Bus: KA-01-AB-1234
   Driver: Rajesh Kumar
   Scheduled Date/Time: [Tomorrow at 10:00 AM]
   Status: SCHEDULED
   ```
4. Click **"Create Trip"**

### PART 2: Passenger Booking Flow

#### Test 1: Browse Routes
1. **Logout** from admin
2. **Login as Passenger** or **Register** new passenger account
3. Go to **"Find Routes"** page
4. ✅ **Verify**: You see the route with:
   - Route name
   - Start → End points
   - District information (Bangalore Urban → Mysore)
   - Taluk information (if visible)
   - Distance and duration
   - Active status badge

#### Test 2: View Route on Map
1. Click **"View Map"** button on the route card
2. ✅ **Verify Full-Screen Map Opens** showing:
   - Route name in header
   - Start and end points
   - District/taluk information
   - Live tracking indicator
   - **Sidebar** with:
     - Route information (distance, duration, status)
     - Bus stops list with all waypoints
     - Each stop shows name, district, taluk, coordinates
   - Map showing route path
3. Click **Back** or **X** to close map

#### Test 3: Search Routes
1. In search box, type "Mysore"
2. Click **"Search"**
3. ✅ **Verify**: Routes containing "Mysore" are shown
4. Try searching by "Bangalore"
5. ✅ **Verify**: Routes with Bangalore are shown
6. Clear search to see all routes again

#### Test 4: View Available Trips
1. Click on the **route card** (not the View Map button)
2. ✅ **Verify**: "Available Trips" section appears showing:
   - Trip heading with route name
   - Trip card with:
     - Bus number (KA-01-AB-1234)
     - Driver name (Rajesh Kumar)
     - Bus capacity and model
     - Departure time and date
     - Available seats count
     - "Book Now" button

#### Test 5: Book a Seat
1. Click **"Book Now"** button on the trip
2. ✅ **Verify Booking Modal Opens** with:
   - **Header**: "Book Your Seat" and route name
   - **Trip Details Section** showing:
     - Route with districts
     - Schedule (time and date)
     - Bus details and capacity
     - Driver name
   - **Seat Legend**:
     - Available (green)
     - Booked (gray)
     - Selected (blue/primary)
   - **Seat Grid**:
     - Driver indicator at top right
     - 4 seats per row
     - All seats numbered (1-40)
     - Most/all seats shown in green (available)

3. Click on any **available seat** (green)
4. ✅ **Verify**:
   - Seat turns blue/primary color
   - "Selected Seat" info box appears showing seat number
   - Can click "Change" to deselect

5. Click **"Confirm Booking"** button
6. ✅ **Verify**:
   - Success toast message appears
   - Modal closes
   - Seat count updates on trip card

#### Test 6: Verify Booking Created
1. Go to **"My Bookings"** page
2. ✅ **Verify New Booking** shows:
   - Route name
   - Start → End points
   - Bus number
   - Seat number (the one you selected)
   - Driver name
   - Status: CONFIRMED (green badge)
   - Cancel button (since it's upcoming)

#### Test 7: Test Seat Unavailability
1. **Open a new browser/incognito window**
2. Login as **different passenger** or **create new passenger account**
3. Navigate to same route and trip
4. Click **"Book Now"**
5. ✅ **Verify**: The seat you booked earlier is **gray (booked)**
6. ✅ **Verify**: Cannot select the booked seat
7. ✅ **Verify**: Available seat count is reduced by 1
8. Select a **different available seat** and book
9. ✅ **Verify**: Booking successful

#### Test 8: Test Double Booking Prevention
1. In the **same passenger account**
2. Try to book the **same trip again**
3. Click "Book Now"
4. Select any available seat
5. Click "Confirm Booking"
6. ✅ **Verify**: Error message: "You already have a booking for this trip"

#### Test 9: Cancel Booking
1. Go to **"My Bookings"**
2. Find your booking (should be upcoming and confirmed)
3. Click **"Cancel"** button
4. ✅ **Verify**: Confirmation dialog appears
5. Click **"OK"** to confirm cancellation
6. ✅ **Verify**:
   - Success message appears
   - Booking status changes to CANCELLED (red badge)
   - Cancel button disappears
   - Seat should be available again for other passengers

#### Test 10: Live Tracking
1. Go to **"Track Bus"** page
2. ✅ **Verify**: Your bookings appear in "Select Trip to Track"
3. Click on a booking
4. ✅ **Verify**:
   - Trip details shown
   - Live/Offline indicator
   - Map displays
   - Location information cards show
   - If driver has started trip and shared location, bus marker appears

### PART 3: Edge Cases Testing

#### Test 11: Fully Booked Trip
1. As admin, create a bus with **capacity: 2**
2. Create a trip with this bus
3. As passenger 1, book seat 1
4. As passenger 2, book seat 2
5. As passenger 3, try to book
6. ✅ **Verify**: "Book Now" button shows "Fully Booked" and is disabled

#### Test 12: Past Trip Booking
1. As admin, create a trip scheduled for **yesterday**
2. As passenger, try to find this trip
3. ✅ **Verify**: Past trip doesn't appear in available trips list

#### Test 13: Cancelled Trip Status
1. As admin, create a trip with status CANCELLED
2. As passenger, try to find this trip
3. ✅ **Verify**: Cancelled trip doesn't appear in available trips

#### Test 14: In-Progress Trip Tracking
1. As admin/driver, update trip status to IN_PROGRESS
2. As driver, start sharing location (if driver module is ready)
3. As passenger with booking for this trip:
   - Go to Track Bus
   - Select the trip
4. ✅ **Verify**: Live location updates on map

## 🔍 What to Check

### Visual Checks
- ✅ All district and taluk information displays correctly
- ✅ Waypoints/stops appear in sidebar and map
- ✅ Seat grid is properly aligned (4 per row)
- ✅ Colors are correct (green/gray/blue)
- ✅ Modal is centered and scrollable
- ✅ Responsive on mobile devices

### Functional Checks
- ✅ Authentication works (redirects if not logged in)
- ✅ Real-time seat availability updates
- ✅ No double bookings allowed
- ✅ Past trips are filtered out
- ✅ Cancelled bookings can't be cancelled again
- ✅ All API calls include auth headers

### Data Checks
- ✅ Seat numbers are correctly assigned
- ✅ Booking count increments properly
- ✅ Available seats calculation is accurate
- ✅ Waypoint coordinates are valid
- ✅ District/taluk data is displayed

## 🐛 Common Issues & Solutions

### Issue 1: "Failed to load routes"
**Solution**: 
- Check backend is running
- Verify DATABASE_URL in backend .env
- Check authorization token is valid

### Issue 2: Seat grid doesn't show
**Solution**:
- Check trip has a bus assigned
- Verify bus has capacity > 0
- Check browser console for errors

### Issue 3: "Booking failed"
**Solution**:
- Ensure trip status is SCHEDULED
- Verify trip is in the future
- Check user is authenticated
- Confirm seat is available

### Issue 4: Districts/Taluks not showing
**Solution**:
- Admin must fill these fields when creating route
- Check route data has startDistrict, endDistrict fields
- Verify waypoints have district and taluk

### Issue 5: Map doesn't display route
**Solution**:
- Check route has waypoints with valid coordinates
- Verify latitude/longitude values are correct
- Check OpenStreetMap is accessible

## 📊 Success Criteria

All tests should pass with:
- ✅ Routes display with district/taluk info
- ✅ Waypoints visible on map and sidebar
- ✅ Seat selection works smoothly
- ✅ Bookings are created successfully
- ✅ Seat availability updates in real-time
- ✅ Double booking is prevented
- ✅ Cancellation works properly
- ✅ Live tracking shows location
- ✅ No console errors
- ✅ All validations work

## 🎉 Expected Results

After completing all tests:
1. Passengers can browse routes with full location details
2. Interactive map shows route path and stops
3. Visual seat selection is intuitive and responsive
4. Bookings are created and managed successfully
5. Real-time updates work correctly
6. All edge cases are handled gracefully
7. User experience is smooth and error-free

## 📝 Test Report Template

```markdown
# Test Report: Passenger Booking System

**Date**: [DATE]
**Tester**: [NAME]
**Environment**: [Development/Staging/Production]

## Test Results

### Admin Setup
- [ ] Route created with district/taluk: PASS/FAIL
- [ ] Bus stops added: PASS/FAIL
- [ ] Bus created: PASS/FAIL
- [ ] Driver account created: PASS/FAIL
- [ ] Trip created: PASS/FAIL

### Passenger Flow
- [ ] Browse routes: PASS/FAIL
- [ ] View route on map: PASS/FAIL
- [ ] Search routes: PASS/FAIL
- [ ] View available trips: PASS/FAIL
- [ ] Book a seat: PASS/FAIL
- [ ] Verify booking: PASS/FAIL
- [ ] Test seat unavailability: PASS/FAIL
- [ ] Test double booking prevention: PASS/FAIL
- [ ] Cancel booking: PASS/FAIL
- [ ] Live tracking: PASS/FAIL

### Edge Cases
- [ ] Fully booked trip: PASS/FAIL
- [ ] Past trip booking: PASS/FAIL
- [ ] Cancelled trip status: PASS/FAIL
- [ ] In-progress trip tracking: PASS/FAIL

## Issues Found
[List any issues discovered]

## Recommendations
[Any suggestions for improvement]
```

---

Happy Testing! 🎊


