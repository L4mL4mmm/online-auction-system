import React from "react";
import { Link } from "react-router";

export const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 pt-20 pb-32 overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white dark:bg-indigo-300 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-200 dark:bg-yellow-400 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-200 dark:bg-pink-400 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 animate-fade-in-up">
            The Future of
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-pink-200 dark:from-yellow-300 dark:to-pink-300">
              Online Auction
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 dark:text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover unique items, place competitive bids, and sell your
            treasures to a global audience. Join thousands of buyers and sellers
            in our trusted marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <button className="group relative px-8 py-4 bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <span className="relative z-10">Get Started</span>
              </button>
            </Link>
            <Link to="/login">
              <button className="px-8 py-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm text-white border-2 border-white/30 dark:border-white/20 rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 font-semibold text-lg hover:scale-105">
                Login
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
