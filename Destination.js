const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      default: 'Tamil Nadu',
    },
    tagline: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    heroImage: {
      type: String,
      required: true,
    },
    gallery: [
      {
        type: String,
      },
    ],
    category: {
      type: String,
      enum: ['Hill Station', 'Heritage & Temple', 'Coastal & Beach', 'Urban & City', 'Nature & Wildlife'],
      default: 'Hill Station',
    },
    bestTimeToVisit: {
      type: String,
      required: true,
    },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    weatherSnippet: {
      avgTemp: String,
      season: String,
    },
    travelTips: [String],
    famousFoods: [String],
    isPopular: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Destination', destinationSchema);
