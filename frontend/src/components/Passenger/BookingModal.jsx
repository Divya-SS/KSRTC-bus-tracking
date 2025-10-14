import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import {
  XMarkIcon,
  TruckIcon,
  MapPinIcon,
  ClockIcon,
  UserIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const BookingModal = ({ trip, route, onClose, onBookingComplete }) => {
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [availableSeats, setAvailableSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingSeats, setLoadingSeats] = useState(true);
  const { user } = useAuth();

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (trip?.id) {
      fetchAvailableSeats();
    }
  }, [trip]);

  const fetchAvailableSeats = async () => {
    try {
      setLoadingSeats(true);
      const response = await axios.get(`${API_BASE_URL}/bookings/trip/${trip.id}/seats`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      setAvailableSeats(response.data.availableSeats);
      setBookedSeats(response.data.bookedSeats);
    } catch (error) {
      console.error('Error fetching seats:', error);
      toast.error('Failed to load seat availability');
    } finally {
      setLoadingSeats(false);
    }
  };

  const handleBooking = async () => {
    if (!selectedSeat) {
      toast.error('Please select a seat');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/bookings`,
        {
          tripId: trip.id,
          seatNumber: selectedSeat
        },
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      toast.success('Booking confirmed successfully!');
      if (onBookingComplete) {
        onBookingComplete(response.data.booking);
      }
      onClose();
    } catch (error) {
      console.error('Error creating booking:', error);
      const errorMessage = error.response?.data?.message || 'Failed to create booking';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Generate seat grid
  const generateSeatGrid = () => {
    const totalSeats = trip?.bus?.capacity || 40;
    const seatsPerRow = 4;
    const rows = Math.ceil(totalSeats / seatsPerRow);
    const seatGrid = [];

    for (let row = 0; row < rows; row++) {
      const rowSeats = [];
      for (let col = 0; col < seatsPerRow; col++) {
        const seatNumber = row * seatsPerRow + col + 1;
        if (seatNumber <= totalSeats) {
          const isBooked = bookedSeats.includes(seatNumber);
          const isSelected = selectedSeat === seatNumber;
          
          rowSeats.push(
            <button
              key={seatNumber}
              onClick={() => !isBooked && setSelectedSeat(seatNumber)}
              disabled={isBooked}
              className={`
                w-12 h-12 rounded-lg font-medium text-sm transition-all
                ${isBooked 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : isSelected
                    ? 'bg-primary-600 text-white ring-2 ring-primary-400'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }
              `}
            >
              {seatNumber}
            </button>
          );
        }
      }
      seatGrid.push(
        <div key={row} className="flex justify-center gap-2 mb-2">
          {rowSeats}
        </div>
      );
    }

    return seatGrid;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Book Your Seat</h2>
            <p className="text-sm text-gray-500 mt-1">{route?.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Trip Details */}
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <MapPinIcon className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Route</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {route?.startPoint} → {route?.endPoint}
                  </p>
                  {(route?.startDistrict || route?.endDistrict) && (
                    <p className="text-xs text-gray-600 mt-1">
                      {route.startDistrict && route.endDistrict 
                        ? `${route.startDistrict} → ${route.endDistrict}`
                        : route.startDistrict || route.endDistrict
                      }
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <ClockIcon className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Schedule</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatTime(trip?.scheduledAt)}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {formatDate(trip?.scheduledAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <TruckIcon className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Bus Details</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {trip?.bus?.busNumber}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    Capacity: {trip?.bus?.capacity} seats
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <UserIcon className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Driver</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {trip?.driver?.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Seat Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Select Your Seat</h3>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-100 rounded"></div>
                  <span className="text-gray-600">Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-gray-300 rounded"></div>
                  <span className="text-gray-600">Booked</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-primary-600 rounded"></div>
                  <span className="text-gray-600">Selected</span>
                </div>
              </div>
            </div>

            {loadingSeats ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-6">
                {/* Driver Section */}
                <div className="flex justify-end mb-6">
                  <div className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
                    🚗 Driver
                  </div>
                </div>

                {/* Seat Grid */}
                <div className="space-y-2">
                  {generateSeatGrid()}
                </div>

                {/* Selected Seat Info */}
                {selectedSeat && (
                  <div className="mt-6 bg-primary-50 border border-primary-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <CheckCircleIcon className="h-6 w-6 text-primary-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Selected Seat</p>
                          <p className="text-lg font-bold text-primary-600">Seat #{selectedSeat}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedSeat(null)}
                        className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                      >
                        Change
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Booking Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Passenger Name:</span>
                <span className="font-medium text-gray-900">{user?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Route:</span>
                <span className="font-medium text-gray-900">
                  {route?.startPoint} → {route?.endPoint}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Bus Number:</span>
                <span className="font-medium text-gray-900">{trip?.bus?.busNumber}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Seat Number:</span>
                <span className="font-medium text-gray-900">
                  {selectedSeat ? `#${selectedSeat}` : 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Journey Date:</span>
                <span className="font-medium text-gray-900">
                  {formatDate(trip?.scheduledAt)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Departure Time:</span>
                <span className="font-medium text-gray-900">
                  {formatTime(trip?.scheduledAt)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {availableSeats.length} seats available
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleBooking}
              disabled={!selectedSeat || loading}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircleIcon className="h-5 w-5 mr-2" />
                  Confirm Booking
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;


