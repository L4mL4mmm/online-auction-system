import React from 'react'
import { FaClock, FaGavel, FaShieldAlt } from 'react-icons/fa'

export const Features = () => {
  return (
    <section className="py-16 md:py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We provide a secure, user-friendly environment for all your
            auction needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="group backdrop-blur-lg bg-white/70 dark:bg-gray-800/70 border border-gray-200/20 dark:border-gray-700/20 rounded-2xl shadow-xl p-8 hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 dark:from-blue-500 dark:to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <FaGavel className="text-3xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Easy Bidding
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
              Place bids with confidence using our intuitive interface. Track
              your bids and get real-time updates on auction status.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group backdrop-blur-lg bg-white/70 dark:bg-gray-800/70 border border-gray-200/20 dark:border-gray-700/20 rounded-2xl shadow-xl p-8 hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 dark:from-green-500 dark:to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <FaShieldAlt className="text-3xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Secure Transactions
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
              Your transactions are protected with industry-standard security
              measures. Buy and sell with complete peace of mind.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group backdrop-blur-lg bg-white/70 dark:bg-gray-800/70 border border-gray-200/20 dark:border-gray-700/20 rounded-2xl shadow-xl p-8 hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 dark:from-orange-500 dark:to-orange-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <FaClock className="text-3xl text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              24/7 Auctions
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
              Never miss an opportunity. Our platform runs around the clock,
              so you can bid and sell whenever it's convenient for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
