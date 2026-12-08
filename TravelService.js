const mongoose = require('mongoose');

const travelServiceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    serviceType: {
      type: String,
      enum: ['cab', 'bus', 'rental', 'agency', 'guide'],
      required: true,
      default: 'cab',
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true,
    },
    destinationName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    vehicleDetails: {
      model: { type: String, default: 'Sedan / SUV / Coach' },
      registrationNumber: { type: String, default: '' },
      isAC: { type: Boolean, default: true },
      seats: { type: Number, default: 4 },
      luggageCapacity: { type: String, default: '3 Bags' },
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    priceUnit: {
      type: String,
      default: 'per day', // 'per day', 'per km', 'per tour', 'per person'
    },
    coverage: [String], // e.g. ['City Tour', 'Airport Pick/Drop', 'Hill Station Sightseeing']
    images: [String],
    rating: {
      type: Number,
      default: 4.6,
      min: 1,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    isApproved: {
      type: Boolean,
      default: true,
    },
    contactPhone: {
      type: String,
      required: true,
    },
    contactEmail: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TravelService', travelServiceSchema);
