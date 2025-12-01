'use client'

import { Star, Clock, Heart, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { dishes, chefs } from '@/data/dummyData'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/store/slices/cartSlice'
import { toggleFavorite } from '@/store/slices/favoritesSlice'
import { useState } from 'react'
import AuthModal from '@/components/AuthModal'

export default function HomePage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const { isLoggedIn } = useAppSelector((state) => state.auth)
  const favoriteIds = useAppSelector((state) => state.favorites.dishIds)
  const dispatch = useAppDispatch()

  // Get top dishes (highest rated)
  const topDishes = dishes
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)

  // Get featured chefs
  const featuredChefs = chefs.slice(0, 4)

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

  return (
    <div className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 dark:from-gray-900 dark:via-slate-800 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative bg-gray-900 dark:bg-gray-800 text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop"
            alt="Restaurant interior"
            fill
            className="object-cover opacity-40 dark:opacity-30"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 lg:mb-6">
              Experience Fine Dining
              <br />
              <span className="text-orange-500">At Bella Vista</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl mb-6 lg:mb-8 max-w-3xl mx-auto text-gray-300">
              Indulge in exquisite flavors crafted by world-class chefs in an elegant atmosphere
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/menu"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold transition-colors text-sm sm:text-base lg:text-lg"
              >
                View Our Menu
              </Link>
              <Link
                href="/booking"
                className="bg-transparent border border-white hover:bg-white hover:text-gray-900 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold transition-colors text-sm sm:text-base lg:text-lg"
              >
                Book a Table
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Top Dishes Section */}
      <section className="py-12 lg:py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our <span className="text-orange-500">Top Dishes</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Discover our most beloved culinary creations, crafted with passion and the finest ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {topDishes.map((dish) => (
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
                    className="w-full h-48 sm:h-56 object-cover"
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
                </div>
                
                <div className="p-4 lg:p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                      {dish.name}
                    </h3>
                    <span className="text-lg sm:text-xl font-bold text-orange-500">
                      ₹{dish.price}
                    </span>
                  </div>
                  
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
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
                      className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white px-4 py-2 rounded-md text-center font-medium transition-colors text-sm sm:text-base"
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

          <div className="text-center mt-8 lg:mt-12">
            <Link
              href="/menu"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold transition-colors text-sm sm:text-base lg:text-lg"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Chefs Section */}
      <section className="py-12 lg:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our <span className="text-orange-500">Master Chefs</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Our talented culinary artists bring years of experience and passion to every dish
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredChefs.map((chef) => (
              <div 
                key={chef.id}
                className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <Image
                  src={chef.image}
                  alt={chef.name}
                  width={300}
                  height={300}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 lg:p-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-1">
                    {chef.name}
                  </h3>
                  <p className="text-orange-500 font-medium mb-2 text-sm sm:text-base">
                    {chef.specialty}
                  </p>
                  <div className="flex items-center space-x-1 mb-3">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {chef.rating}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      • {chef.experience} years exp.
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
                    {chef.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 lg:mt-12">
            <Link
              href="/chefs"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold transition-colors text-sm sm:text-base lg:text-lg"
            >
              Meet All Chefs
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 lg:py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="text-center">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 lg:w-8 lg:h-8 text-orange-500" />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                Premium Quality
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400">
                We use only the finest, freshest ingredients sourced from trusted suppliers
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 lg:w-8 lg:h-8 text-orange-500" />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                Fast Service
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400">
                Quick preparation without compromising on quality or taste
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 lg:w-8 lg:h-8 text-orange-500" />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                Made with Love
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400">
                Every dish is crafted with passion and attention to detail
              </p>
            </div>
          </div>
        </div>
      </section>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  )
}
