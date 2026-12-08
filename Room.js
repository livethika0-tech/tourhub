const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    roomType: {
      type: String,
      required: true,
      enum: ['Standard Room', 'Deluxe Room', 'Super Deluxe Mountain View', 'Executive Suite', 'Family Cottage', 'Luxury Villa'],
      default: 'Deluxe Room',
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    capacity: {
      adults: { type: Number, default: 2 },
      children: { type: Number, default: 1 },
    },
    bedType: {
      type: String,
      default: '1 King Bed or 2 Twin Beds',
    },
    amenities: [String],
    isAvailable: {
      type: Boolean,
      default: true,
    },
    availableUnits: {
      type: Number,
      default: 5,
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);
