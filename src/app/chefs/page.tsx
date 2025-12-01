'use client'

import { Star, Calendar, Award, ChefHat } from 'lucide-react'
import Image from 'next/image'
import { chefs } from '@/data/dummyData'

export default function ChefsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 dark:from-gray-900 dark:via-slate-800 dark:to-gray-800">
      {/* Header Section */}
      <section className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">"
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                <ChefHat className="w-8 h-8 text-orange-500" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Meet Our <span className="text-orange-500">Master Chefs</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Our talented culinary team brings years of expertise and passion to create 
              extraordinary dining experiences for our guests
            </p>
          </div>
        </div>
      </section>

      {/* Chefs Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {chefs.map((chef, index) => (
              <div 
                key={chef.id}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300`}
              >
                {/* Chef Image */}
                <div className="w-full lg:w-1/2">
                  <Image
                    src={chef.image}
                    alt={chef.name}
                    width={400}
                    height={500}
                    className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                  />
                </div>

                {/* Chef Details */}
                <div className="w-full lg:w-1/2 p-6 lg:p-8">
                  <div className="space-y-4">
                    {/* Name and Specialty */}
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {chef.name}
                      </h2>
                      <p className="text-lg font-medium text-orange-500 mb-4">
                        {chef.specialty}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-6 mb-6">
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                          <Star className="w-5 h-5 text-orange-500" />
                        </div>
                        <div>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">
                            {chef.rating}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Rating
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-orange-500" />
                        </div>
                        <div>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">
                            {chef.experience}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Years Experience
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                          <Award className="w-5 h-5 text-orange-500" />
                        </div>
                        <div>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">
                            Master
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Level
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {chef.bio}
                    </p>

                    {/* Specialties */}
                    <div className="pt-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
                        Specializes In
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {chef.specialty.split(' & ').map((specialty, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium"
                          >
                            {specialty.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Experience Their <span className="text-orange-500">Culinary Mastery</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Book a table to taste the exceptional dishes created by our award-winning chefs, 
              or browse our menu to see their signature creations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/booking"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Book a Table
              </a>
              <a
                href="/menu"
                className="inline-block bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                View Menu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="py-12 lg:py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our Culinary <span className="text-orange-500">Excellence</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Numbers that speak to our commitment to exceptional dining
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">
                50+
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                Years Combined Experience
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">
                15+
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                International Awards
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">
                100+
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                Signature Dishes
              </p>
            </div>

            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">
                4.8
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">
                Average Chef Rating
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}