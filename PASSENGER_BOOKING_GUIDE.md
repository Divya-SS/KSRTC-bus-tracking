# Passenger Booking System Guide

## Overview
This guide explains the passenger booking system that integrates with the admin's route and stop management features.

## Features Implemented

### 1. Enhanced Route Display
- **District & Taluk Information**: Routes now display Karnataka district and taluk information for both start and end points
- **Waypoints/Stops**: Shows all intermediate bus stops along the route
- **Live Map View**: Full-screen map view showing route path and all stops

### 2. Complete Booking Flow

#### Booking Modal (`BookingModal.jsx`)
A comprehensive booking interface with:
- **Trip Details Display**:
  - Route information with district/taluk
  - Bus details (number, capacity)
  - Driver information
  - Scheduled date and time

- **Interactive Seat Selection**:
  - Visual seat grid layout
  - Real-time seat availability
  - Color-coded seats:
    - Green: Available
    - Gray: Booked
    - Primary (Blue): Selected
  - Displays driver position
  - Shows available seat count

- **Booking Summary**:
  - Passenger name
  - Route details
  - Selected seat number
  - Journey date and time

#### How to Book:
1. **Find Routes**: Navigate to "Find Routes" page
2. **Search Routes**: Use the search bar to find routes by name, start point, or destination
3. **View Route Details**: 
   - Click on a route to see available trips
   - Click "View Map" to see the route on a full-screen map with all stops
4. **Select Trip**: Browse available trips showing:
   - Bus number and capacity
   - Driver name
   - Departure time
   - Available seats count
5. **Book Seat**:
   - Click "Book Now" on desired trip
   - Select seat from the interactive seat grid
   - Review booking summary
   - Click "Confirm Booking"

### 3. Updated Passenger Pages

#### Dashboard (`Dashboard.jsx`)
- Shows upcoming trips with full route information
- Displays recent bookings
- Quick action cards for:
  - Finding routes
  - Managing bookings
  - Tracking buses

#### Routes Page (`Routes.jsx`)
- Search functionality for routes
- Grid view of all routes with:
  - District and taluk information
  - Distance and duration
  - Active/inactive status
  - Map view button
- Available trips section with:
  - Bus and driver details
  - Seat availability
  - Direct booking button

#### Bookings Page (`Bookings.jsx`)
- View all bookings (upcoming and past)
- Cancel upcoming bookings
- Shows booking status (Confirmed/Cancelled)
- Displays complete trip information

#### Tracking Page (`Tracking.jsx`)
- Select from confirmed upcoming trips
- Real-time bus location tracking
- Shows:
  - Current GPS coordinates
  - Speed and heading
  - Last update time
- Interactive map with live bus position

## Integration with Admin Features

### Admin Route Management
Admins can create routes with:
- Start/End points with district and taluk
- Waypoints/stops management
- Real road path calculation
- Distance and duration

### Stop Management
Admins can:
- Add intermediate stops with district/taluk
- Auto-geocode locations
- Edit and delete stops
- View stops on map

### Passenger Experience
Passengers see:
- All route details including districts and taluks
- Complete list of bus stops along the route
- Accurate map visualization
- Seat availability for each trip

## API Endpoints Used

### Routes
- `GET /api/routes` - Get all routes
- `GET /api/routes/search/:query` - Search routes
- `GET /api/routes/:id` - Get route details

### Trips
- `GET /api/trips?routeId=&status=SCHEDULED` - Get available trips

### Bookings
- `POST /api/bookings` - Create booking
  ```json
  {
    "tripId": "string",
    "seatNumber": number
  }
  ```
- `GET /api/bookings?userId=` - Get user bookings
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `GET /api/bookings/trip/:tripId/seats` - Get seat availability

### Locations
- `GET /api/locations/trip/:tripId/latest` - Get latest bus location

## Authentication
All API requests require authentication:
```javascript
headers: {
  'Authorization': `Bearer ${localStorage.getItem('token')}`
}
```

## User Context
The system uses React Context for user management:
- `useAuth()` - Get current user information
- `useSocket()` - WebSocket connection for live tracking
- `useNotifications()` - Notification management

## Error Handling
- Form validation for booking
- Seat availability checking
- Prevents double booking
- Shows user-friendly error messages
- Handles authentication errors

## Responsive Design
- Mobile-friendly seat selection
- Responsive grid layouts
- Touch-friendly buttons
- Optimized for all screen sizes

## Color Coding
- **Primary (Blue)**: Selected items, active states
- **Green**: Available seats, confirmed status
- **Gray**: Booked seats, inactive items
- **Red**: Cancelled bookings, errors
- **Yellow**: Warning states, seats left indicator

## Future Enhancements
- Payment integration
- QR code tickets
- Seat preferences
- Multi-seat booking
- Booking history filters
- Route favorites
- Email/SMS confirmations
- Real-time price display


