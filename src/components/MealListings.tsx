import React, { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import MealCard from './MealCard';
import { Meal } from '../types';

const allMeals: Meal[] = [
  {
    id: '1',
    name: 'Power Bowl Supreme',
    description: 'Quinoa, grilled chicken, sweet potato, avocado, and tahini dressing',
    price: 139,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'post-workout',
    macros: { protein: 45, carbs: 38, fat: 18, calories: 520 },
    tags: ['High-Protein', 'Gluten Free', 'Recovery']
  },
  {
    id: '2',
    name: 'Pre-Game Pasta',
    description: 'Whole wheat pasta with lean ground turkey and marinara sauce',
    price: 119,
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'pre-workout',
    macros: { protein: 35, carbs: 58, fat: 12, calories: 480 },
    tags: ['High Carb', 'Energy Boost', 'Whole Grain']
  },
  {
    id: '3',
    name: 'Recovery Salmon Bowl',
    description: 'Wild-caught salmon, brown rice, roasted vegetables, and lemon herb sauce',
    price: 164,
    image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'recovery',
    macros: { protein: 42, carbs: 32, fat: 22, calories: 485 },
    tags: ['Recovery', 'Anti-Inflammatory', 'Premium']
  },
  {
    id: '4',
    name: 'Vegan Power Smoothie Bowl',
    description: 'Acai bowl with banana, berries, granola, and plant protein powder',
    price: 104,
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'pre-workout',
    macros: { protein: 28, carbs: 45, fat: 8, calories: 380 },
    tags: ['Vegan', 'Quick Energy', 'Antioxidants']
  },
  {
    id: '6',
    name: 'Plant Protein Plate',
    description: 'Lentils, quinoa, hemp seeds, mixed vegetables, and tahini',
    price: 114,
    image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'recovery',
    macros: { protein: 32, carbs: 48, fat: 12, calories: 395 },
    tags: ['Vegan', 'High-Protein', 'Sustainable']
  },
  {
    id: '7',
    name: 'Muscle Builder Wrap',
    description: 'Grilled chicken, black beans, brown rice, and Greek yogurt sauce',
    price: 129,
    image: 'https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'post-workout',
    macros: { protein: 48, carbs: 42, fat: 15, calories: 465 },
    tags: ['High-Protein', 'Muscle Building', 'Balanced']
  },
  {
    id: '8',
    name: 'Keto Salmon Salad',
    description: 'Atlantic salmon, mixed greens, avocado, nuts, and olive oil dressing',
    price: 144,
    image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'recovery',
    macros: { protein: 38, carbs: 6, fat: 28, calories: 420 },
    tags: ['Keto', 'Recovery', 'Omega-3']
  }
];

const filterOptions = [
  { id: 'all', label: 'All Meals', color: 'bg-gray-100 text-gray-700' },
  { id: 'pre-workout', label: 'Pre-Workout', color: 'bg-red-100 text-red-700' },
  { id: 'post-workout', label: 'Post-Workout', color: 'bg-green-100 text-green-700' },
  { id: 'recovery', label: 'Recovery', color: 'bg-blue-100 text-blue-700' },
  { id: 'vegan', label: 'Vegan', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'keto', label: 'Keto', color: 'bg-purple-100 text-purple-700' },
  { id: 'high-protein', label: 'High-Protein', color: 'bg-orange-100 text-orange-700' }
];

const MealListings: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMeals = allMeals.filter(meal => {
    const matchesFilter = selectedFilter === 'all' || 
      meal.category === selectedFilter || 
      meal.tags.some(tag => tag.toLowerCase().includes(selectedFilter.replace('-', ' ')));
    
    const matchesSearch = meal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meal.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Performance-Optimized Meals
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Every meal is crafted by sports nutritionists to maximize your athletic potential
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search meals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-2 bg-white rounded-lg p-2 shadow-sm border">
              <Filter className="w-5 h-5 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {filterOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedFilter(option.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedFilter === option.id
                        ? option.color + ' shadow-sm'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Meal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMeals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>

        {filteredMeals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No meals found matching your criteria</p>
            <button 
              onClick={() => {
                setSelectedFilter('all');
                setSearchTerm('');
              }}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MealListings;