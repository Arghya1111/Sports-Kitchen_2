const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['pre-workout', 'post-workout', 'recovery', 'maintenance']
  },
  image: {
    type: String,
    required: true
  },
  images: [String], // Additional images
  macros: {
    protein: {
      type: Number,
      required: true,
      min: 0
    },
    carbs: {
      type: Number,
      required: true,
      min: 0
    },
    fat: {
      type: Number,
      required: true,
      min: 0
    },
    calories: {
      type: Number,
      required: true,
      min: 0
    },
    fiber: Number,
    sugar: Number,
    sodium: Number
  },
  ingredients: [{
    name: String,
    quantity: String,
    allergens: [String]
  }],
  tags: [String],
  dietaryInfo: {
    isVegan: {
      type: Boolean,
      default: false
    },
    isVegetarian: {
      type: Boolean,
      default: false
    },
    isGlutenFree: {
      type: Boolean,
      default: false
    },
    isKeto: {
      type: Boolean,
      default: false
    },
    isDairyFree: {
      type: Boolean,
      default: false
    }
  },
  preparationTime: {
    type: Number, // in minutes
    default: 30
  },
  servingSize: {
    type: String,
    default: '1 portion'
  },
  availability: {
    type: Boolean,
    default: true
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  nutritionistNotes: String,
  bestFor: [String], // e.g., ['pre-workout', 'muscle-building']
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for search functionality
mealSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Meal', mealSchema);