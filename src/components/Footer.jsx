
import React from 'react'
import { Link } from 'react-router'
import {
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiArrowUpRight
} from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className='bg-[#302820] text-[#FFF1DE] px-6 sm:px-10 pt-16 pb-6'>

      {/* Main Footer */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12'>

        {/* Brand */}
        <div className='lg:col-span-1'>
          <Link to="/" className='flex items-center'>
            <h1 className='font-[aurora] capitalize font-bold text-3xl'>
              culinary.
            </h1>
            <h2 className='font-[baltime] text-amber-500 text-2xl'>
              Hub
            </h2>
          </Link>

          <p className='font-[garet] text-sm text-white/60 leading-relaxed mt-4 max-w-xs'>
            Good food, better stories. Discover recipes,
            explore flavours, and make every meal special.
          </p>

          {/* Social Icons */}
          <div className='flex gap-4 mt-6 text-xl text-amber-400'>
            <a href="#" aria-label="Instagram" className='hover:text-white transition-colors'>
              <FiInstagram />
            </a>
            <a href="#" aria-label="Facebook" className='hover:text-white transition-colors'>
              <FiFacebook />
            </a>
            <a href="#" aria-label="YouTube" className='hover:text-white transition-colors'>
              <FiYoutube />
            </a>
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h3 className='font-[aurora] text-xl mb-5'>Explore</h3>

          <div className='flex flex-col gap-3 font-[garet] text-sm text-white/60'>
            <Link to="/" className='hover:text-amber-400 transition-colors'>Home</Link>
            <Link to="/recipes" className='hover:text-amber-400 transition-colors'>All Recipes</Link>
            <Link to="/about" className='hover:text-amber-400 transition-colors'>About Us</Link>
            <Link to="/favorites" className='hover:text-amber-400 transition-colors'>Favorites</Link>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className='font-[aurora] text-xl mb-5'>Categories</h3>

          <div className='flex flex-col gap-3 font-[garet] text-sm text-white/60'>
            <Link to="/recipes?category=breakfast" className='hover:text-amber-400 transition-colors'>Breakfast</Link>
            <Link to="/recipes?category=lunch" className='hover:text-amber-400 transition-colors'>Lunch</Link>
            <Link to="/recipes?category=dinner" className='hover:text-amber-400 transition-colors'>Dinner</Link>
            <Link to="/recipes?category=healthy" className='hover:text-amber-400 transition-colors'>Healthy</Link>
            <Link to="/recipes?category=desserts" className='hover:text-amber-400 transition-colors'>Desserts</Link>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className='font-[aurora] text-xl mb-3'>
            Stay Inspired!
          </h3>

          <p className='font-[garet] text-sm text-white/60 leading-relaxed mb-5'>
            Get delicious recipes and fresh inspiration
            delivered straight to your inbox.
          </p>

          <form className='flex items-center border border-white/20 rounded-full p-1'>
            <input
              type="email"
              placeholder="Your email address"
              className='w-full min-w-0 bg-transparent outline-none px-3 text-sm placeholder:text-white/40'
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className='shrink-0 bg-amber-500 text-black p-3 rounded-full hover:bg-amber-400 transition-colors'
            >
              <FiArrowUpRight />
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className='border-t border-white/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3'>

        <p className='text-white/50 text-xs font-[garet]'>
          © {new Date().getFullYear()} Culinary Hub. All rights reserved.
        </p>

        <p className='text-white/50 text-xs font-[garet]'>
          Made with ♥ for food lovers.
        </p>

      </div>

    </footer>
  )
}

export default Footer