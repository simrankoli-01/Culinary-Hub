import React, { useContext } from 'react'
import foodImage from '../assets/dishes.png'
import { Link } from 'react-router'
import Categories from '../home/Categories'

const Home = () => {
  return (
    <div className='min-h-screen w-full'>

      <section className='flex h-screen px-5 sm:px-8 md:px-10  md:pt-30 pt-24 flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-4'>

        {/* Hero Content */}
        <div className='w-full md:w-[50%] text-center md:text-left'>

          <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-[7vw] leading-none tracking-tight font-[kyrilla]'>
            Good Food,
            <span className='block text-amber-400 text-4xl sm:text-5xl md:text-6xl lg:text-[5vw] font-[aurora]'>
              Better Stories.
            </span>
          </h1>

          <p className='max-w-xl mx-auto md:mx-0 font-[baltime] text-lg sm:text-xl md:text-2xl text-black/75 leading-snug py-5'>
            Explore delicious recipes, discover exciting flavours, and turn everyday cooking into something special.
          </p>

          {/* Buttons */}
          <div className='flex flex-col sm:flex-row justify-center md:justify-start gap-3 font-[kyrilla] text-lg'>

            <Link
              to="/recipes"
              className='border border-black hover:border-amber-700 hover:text-amber-700 transition-colors text-black px-5 py-2 rounded-2xl'
            >
              Explore Recipes ➡
            </Link>

            <Link
              to="/about"
              className='border border-black hover:border-amber-700 hover:text-amber-700 transition-colors text-black px-5 py-2 rounded-2xl'
            >
              Discover More
            </Link>

          </div>
        </div>

        {/* Hero Image */}
        <div className='w-full md:w-[45%] h-[65vw] sm:h-[55vw] md:h-[38vw] lg:h-[34vw]'>
          <img
            src={foodImage}
            className='w-full h-full object-contain'
            alt="Delicious food"
          />
        </div>

      </section>

      <Categories />
    </div>
  )
}

export default Home