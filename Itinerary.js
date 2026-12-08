const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    destination: {
      type: String,
      required: true,
    },
    days: {
      type: Number,
      required: true,
      default: 3,
    },
    budget: {
      type: Number,
      required: true,
    },
    people: {
      type: Number,
      default: 2,
    },
    travelPreference: {
      type: String,
      default: 'Moderate / Balanced',
    },
    interests: [String],
    title: {
      type: String,
      required: true,
    },
    summary: String,
    estimatedBudgetBreakdown: {
      stay: Number,
      food: Number,
      travel: Number,
      sightseeing: Number,
      contingency: Number,
      total: Number,
    },
    dayWisePlan: [
      {
        day: Number,
        title: String,
        theme: String,
        activities: [
          {
            time: String,
            title: String,
            description: String,
            location: String,
            entryFee: String,
            category: String,
          },
        ],
        meals: {
          breakfast: String,
          lunch: String,
          dinner: String,
        },
        staySuggestion: String,
        travelTip: String,
      },
    ],
    hotelSuggestions: [
      new mongoose.Schema(
        {
          name: String,
          type: String,
          estimatedPricePerNight: String,
          rating: Number,
          highlight: String,
        },
        { _id: false }
      ),
    ],
    travelTips: [String],
    foodRecommendations: [String],
    bestTimeToVisit: String,
    generatedBy: {
      type: String,
      enum: ['gemini', 'fallback_engine'],
      default: 'fallback_engine',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Itinerary', itinerarySchema);
