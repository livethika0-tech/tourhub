const mongoose = require('mongoose');

const touristPlaceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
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
    category: {
      type: String,
      enum: ['Nature', 'Historical', 'Religious', 'Adventure', 'Garden/Park', 'Viewpoint', 'Cultural'],
      default: 'Nature',
    },
    images: [
      {
        type: String,
      },
    ],
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    address: {
      type: String,
      required: true,
    },
    openingHours: {
      type: String,
      default: '9:00 AM - 6:00 PM',
    },
    entryFee: {
      type: String,
      default: '₹30 per adult',
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 1,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    tags: [String],
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('TouristPlace', touristPlaceSchema);
