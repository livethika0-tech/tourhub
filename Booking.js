const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      unique: true,
      required: true,
      default: () => 'TH-' + Math.floor(100000 + Math.random() * 900000),
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    itemType: {
      type: String,
      enum: ['hotel', 'travel'],
      required: true,
    },
    // For Hotel Bookings
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel',
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
    },
    hotelName: String,
    roomTypeName: String,
    checkInDate: Date,
    checkOutDate: Date,
    nights: {
      type: Number,
      default: 1,
    },
    numberOfRooms: {
      type: Number,
      default: 1,
    },

    // For Travel Bookings
    travelService: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TravelService',
    },
    travelServiceName: String,
    travelServiceType: String,
    travelDate: Date,
    returnDate: Date,
    pickupLocation: String,
    dropLocation: String,

    // Common Booking Fields
    destinationName: {
      type: String,
      required: true,
    },
    numberOfGuests: {
      type: Number,
      default: 1,
    },
    guestName: {
      type: String,
      required: true,
    },
    guestEmail: {
      type: String,
      required: true,
    },
    guestPhone: {
      type: String,
      required: true,
    },
    specialRequests: {
      type: String,
      default: '',
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['confirmed', 'pending', 'cancelled', 'completed'],
      default: 'confirmed',
    },
    paymentStatus: {
      type: String,
      enum: ['paid', 'pending', 'pay_on_arrival'],
      default: 'paid',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
