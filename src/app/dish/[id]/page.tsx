'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Star, Clock, Heart, ShoppingCart, ArrowLeft, Leaf, Flame, Minus, Plus } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { dishes } from '@/data/dummyData'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/store/slices/cartSlice'
import { toggleFavorite } from '@/store/slices/favoritesSlice'
import AuthModal from '@/components/AuthModal'

export default function DishDetailPage() {
  const params = useParams()
  const dishId = params.id as string
  const [quantity, setQuantity] = useState(1)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  
  const { isLoggedIn } = useAppSelector((state) => state.auth)
  const favoriteIds = useAppSelector((state) => state.favorites.dishIds)
  const dispatch = useAppDispatch()

  const dish = dishes.find(d => d.id === dishId)

  if (!dish) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Dish Not Found
          </h1>
          <Link 
            href="/menu"
            className="text-orange-500 hover:text-orange-600 font-medium"
          >
            ← Back to Menu
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart({
        id: dish.id,
        name: dish.name,
        price: dish.price,
        image: dish.image,
      }))
    }
  }

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(dish.id))
  }

  const relatedDishes = dishes
    .filter(d => d.category === dish.category && d.id !== dish.id)
    .slice(0, 3)

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Back Navigation */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link 
              href="/menu"
              className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Menu</span>
            </Link>
          </div>
        </div>

        {/* Dish Details */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="relative">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  width={600}
                  height={400}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg shadow-lg"
                />
                <button
                  onClick={handleToggleFavorite}
                  className={`absolute top-4 right-4 p-3 rounded-full shadow-lg transition-colors ${
                    favoriteIds.includes(dish.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white text-gray-600 hover:bg-red-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${favoriteIds.includes(dish.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium">
                    {dish.category}
                  </span>
                  {dish.isVegetarian && (
                    <div className="flex items-center space-x-1 px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs">
                      <Leaf className="w-3 h-3" />
                      <span>Vegetarian</span>
                    </div>
                  )}
                  {dish.isSpicy && (
                    <div className="flex items-center space-x-1 px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-full text-xs">
                      <Flame className="w-3 h-3" />
                      <span>Spicy</span>
                    </div>
                  )}
                </div>
                
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  {dish.name}
                </h1>
                
                <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-6">
                  {dish.description}
                </p>
              </div>

              {/* Rating and Time */}
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-medium text-gray-900 dark:text-white">
                    {dish.rating}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">(4.8/5)</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                  <Clock className="w-5 h-5" />
                  <span className="text-lg">{dish.preparationTime} minutes</span>
                </div>
              </div>

              {/* Price */}
              <div className="text-3xl sm:text-4xl font-bold text-orange-500">
                ₹{dish.price}
              </div>

              {/* Ingredients */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Ingredients
                </h3>
                <div className="flex flex-wrap gap-2">
                  {dish.ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-lg font-medium text-gray-900 dark:text-white">
                    Quantity:
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-lg font-medium text-gray-900 dark:text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart • ₹{(dish.price * quantity).toFixed(0)}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Related Dishes */}
          {relatedDishes.length > 0 && (
            <div className="mt-16 lg:mt-20">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-8">
                More from <span className="text-orange-500">{dish.category}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedDishes.map((relatedDish) => (
                  <Link
                    key={relatedDish.id}
                    href={`/dish/${relatedDish.id}`}
                    className="group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                      <Image
                        src={relatedDish.image}
                        alt={relatedDish.name}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">
                          {relatedDish.name}
                        </h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {relatedDish.rating}
                            </span>
                          </div>
                          <span className="text-lg font-bold text-orange-500">
                            ${relatedDish.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  )
}