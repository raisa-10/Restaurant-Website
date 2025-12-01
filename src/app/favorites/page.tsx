'use client'

import { useState } from 'react'
import { Heart, Star, Clock, ShoppingCart, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { dishes } from '@/data/dummyData'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/store/slices/cartSlice'
import { toggleFavorite, clearFavorites } from '@/store/slices/favoritesSlice'
import AuthModal from '@/components/AuthModal'

export default function FavoritesPage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const favoriteIds = useAppSelector((state) => state.favorites.dishIds)
  const { isLoggedIn } = useAppSelector((state) => state.auth)
  const dispatch = useAppDispatch()

  const favoriteDishes = dishes.filter(dish => favoriteIds.includes(dish.id))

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

  const handleClearFavorites = () => {
    dispatch(clearFavorites())
  }

  if (favoriteDishes.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <Heart className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            No Favorites Yet
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Start exploring our menu and save your favorite dishes by clicking the heart icon!
          </p>
          <Link
            href="/menu"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 dark:from-gray-900 dark:via-slate-800 dark:to-gray-800">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <Link 
                href="/menu"
                className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Menu</span>
              </Link>
              
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Your Favorites
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {favoriteDishes.length} favorite dish{favoriteDishes.length !== 1 ? 'es' : ''}
                </p>
              </div>
              
              {favoriteDishes.length > 0 && (
                <button
                  onClick={handleClearFavorites}
                  className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Favorites Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteDishes.map((dish) => (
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
                    className="absolute top-3 right-3 p-2 rounded-full shadow-md bg-red-500 text-white hover:bg-red-600 transition-colors"
                  >
                    <Heart className="w-4 h-4 fill-current" />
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
        </div>

        {/* Recommended Section */}
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Discover More <span className="text-orange-500">Delicious Dishes</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Explore our full menu to find more dishes you might love
              </p>
            </div>
            <div className="text-center">
              <Link
                href="/menu"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Browse Full Menu
              </Link>
            </div>
          </div>
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  )
}