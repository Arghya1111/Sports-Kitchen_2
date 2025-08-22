const express = require('express');
const Meal = require('../models/Meal');
const router = express.Router();

// Get all meals with filtering and search
router.get('/', async (req, res) => {
  try {
    const {
      category,
      tags,
      search,
      minPrice,
      maxPrice,
      isVegan,
      isVegetarian,
      isGlutenFree,
      isKeto,
      page = 1,
      limit = 12,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { 
      availability: true,
      // Exclude beef-based meals
      name: { $not: /beef/i },
      description: { $not: /beef/i },
      'ingredients.name': { $not: /beef/i }
    };

    if (category) filter.category = category;
    if (tags) filter.tags = { $in: tags.split(',') };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Dietary filters
    if (isVegan === 'true') filter['dietaryInfo.isVegan'] = true;
    if (isVegetarian === 'true') filter['dietaryInfo.isVegetarian'] = true;
    if (isGlutenFree === 'true') filter['dietaryInfo.isGlutenFree'] = true;
    if (isKeto === 'true') filter['dietaryInfo.isKeto'] = true;

    // Search functionality
    if (search) {
      filter.$text = { $search: search };
    }

    // Sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const meals = await Meal.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('createdBy', 'name');

    const total = await Meal.countDocuments(filter);

    res.json({
      meals,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });

  } catch (error) {
    console.error('Get meals error:', error);
    res.status(500).json({ error: 'Server error fetching meals' });
  }
});

// Get single meal by ID
router.get('/:id', async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id)
      .populate('createdBy', 'name');

    if (!meal) {
      return res.status(404).json({ error: 'Meal not found' });
    }

    res.json({ meal });

  } catch (error) {
    console.error('Get meal error:', error);
    res.status(500).json({ error: 'Server error fetching meal' });
  }
});

// Get meal categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Meal.distinct('category');
    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const count = await Meal.countDocuments({ 
          category, 
          availability: true 
        });
        return { category, count };
      })
    );

    res.json({ categories: categoriesWithCount });

  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Server error fetching categories' });
  }
});

// Get popular meals
router.get('/popular/list', async (req, res) => {
  try {
    const popularMeals = await Meal.find({ availability: true })
      .sort({ 'rating.average': -1, 'rating.count': -1 })
      .limit(8);

    res.json({ meals: popularMeals });

  } catch (error) {
    console.error('Get popular meals error:', error);
    res.status(500).json({ error: 'Server error fetching popular meals' });
  }
});

module.exports = router;