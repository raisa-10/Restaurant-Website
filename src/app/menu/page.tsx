'use client'

import { useState } from 'react'
import { Star, Clock, Heart, ShoppingCart, Filter, Search } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { dishes, categories } from '@/data/dummyData'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/store/slices/cartSlice'
import { toggleFavorite } from '@/store/slices/favoritesSlice'
import AuthModal from '@/components/AuthModal'

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('name')
  const [searchQuery, setSearchQuery] = useState('')
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const { isLoggedIn } = useAppSelector((state) => state.auth)
  const favoriteIds = useAppSelector((state) => state.favorites.dishIds)
  const dispatch = useAppDispatch()

  const handleAddToCart = (dish: typeof dishes[0]) => {
    dispatch(addToCart({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
    }))
  }

  const handleToggleFavorite = (dishId: string) => {
    dispatch(toggleFavorite(dishId))
  }

  // Show authentication modal if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-100 via-red-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900 flex items-center justify-center">"
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-9a2 2 0 00-2-2H6a2 2 0 00-2 2v9a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Please Sign In to View Menu
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Access our exclusive menu and start ordering your favorite dishes! Join thousands of satisfied customers.
          </p>
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="inline-block bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Sign In Now
          </button>
        </div>
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      </div>
    )
  }

  // Filter dishes by category and search query
  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = selectedCategory === 'All' || dish.category === selectedCategory
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         dish.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dish.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Sort dishes
  const sortedDishes = [...filteredDishes].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'time':
        return a.preparationTime - b.preparationTime
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-slate-800 dark:to-gray-800">
        {/* Header Section */}
        <section className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Our <span className="text-orange-500">Menu</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Explore our carefully curated selection of dishes, each prepared with the finest ingredients
              </p>
            </div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search dishes by name, category, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white text-gray-900 placeholder-gray-500 dark:placeholder-gray-400 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Category Filters */}
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Category:</span>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                        selectedCategory === category
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-orange-900/20'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                  <option value="rating">Highest Rated</option>
                  <option value="time">Preparation Time</option>
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing {sortedDishes.length} dish{sortedDishes.length !== 1 ? 'es' : ''}
                {selectedCategory !== 'All' && ` in ${selectedCategory}`}
              </p>
            </div>
          </div>
        </section>

        {/* Menu Grid */}
        <section className="py-8 lg:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {sortedDishes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  No dishes found in this category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedDishes.map((dish) => (
                  <div 
                    key={dish.id} 
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="relative">
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover"
                      />
                      <button
                        onClick={() => handleToggleFavorite(dish.id)}
                        className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-colors ${
                          favoriteIds.includes(dish.id)
                            ? 'bg-red-500 text-white'
                            : 'bg-white text-gray-600 hover:bg-red-50'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${favoriteIds.includes(dish.id) ? 'fill-current' : ''}`} />
                      </button>
                      {dish.isVegetarian && (
                        <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Vegetarian
                        </div>
                      )}
                      {dish.isSpicy && (
                        <div className="absolute top-12 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Spicy
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1">
                          {dish.name}
                        </h3>
                        <span className="text-lg font-bold text-orange-500 ml-2">
                          ₹{dish.price}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {dish.description}
                      </p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {dish.rating}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{dish.preparationTime} min</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Link
                          href={`/dish/${dish.id}`}
                          className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white px-4 py-2 rounded-md text-center font-medium transition-colors text-sm"
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => handleAddToCart(dish)}
                          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md transition-colors flex items-center justify-center"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  )
}