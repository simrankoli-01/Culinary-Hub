import React from 'react'
import foodImage from '../assets/dishes.png'
import { Link } from 'react-router'
import { LuArrowRight, LuSparkles } from 'react-icons/lu'
import Categories from '../home/Categories'
import PopularRecipe from '../home/PopularRecipe'
import QuickRecipe from '../home/QuickRecipe'
import WhyUs from '../home/WhyUs'

const Home = () => {
  return (
    <div className='min-h-screen w-full bg-stone-50'>
      {/* Hero Section */}
      <section className='relative overflow-hidden bg-linear-to-b from-amber-50/60 via-stone-50 to-white px-4 sm:px-8 md:px-12 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[92vh] lg:py-16 flex items-center'>
        {/* Subtle decorative warm glow */}
        <div className='pointer-events-none absolute -top-24 right-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-amber-300/20 blur-3xl' />

        <div className='max-w-7xl mx-auto w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12'>
          {/* Hero Content */}
          <div className='w-full lg:w-[54%] text-center lg:text-left'>
            <div className='inline-flex mt-2 items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-200/80 text-amber-800 text-xs sm:text-sm font-[garet] font-medium mb-1'>
              <LuSparkles className='w-3.5 h-3.5 text-amber-600' />
              <span>Fresh &amp; Curated Daily</span>
            </div>

            <h1 className='text-4xl sm:text-6xl md:text-7xl xl:text-[5.25rem] leading-[1.05] tracking-tight font-[kyrilla] text-stone-900'>
              Good Food,
              <span className='block text-amber-500 text-3xl sm:text-5xl md:text-6xl xl:text-[4rem] font-[aurora] mt-1 sm:mt-2'>
                Better Stories.
              </span>
            </h1>

            <p className='max-w-xl mx-auto lg:mx-0 font-[baltime] text-base sm:text-xl md:text-2xl text-stone-600 leading-relaxed mt-2 mb-4'>
              Explore delicious recipes, discover exciting flavours, and turn everyday cooking into something special.
            </p>

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 font-[kyrilla] text-base sm:text-lg'>
              <Link
                to='/recipes'
                className='group inline-flex items-center justify-center gap-2.5 bg-stone-900 hover:bg-amber-600 text-white px-6 py-2 rounded-full shadow-md hover:shadow-xl hover:shadow-amber-600/20 transition-all duration-300'
              >
                <span>Explore Recipes</span>
                <LuArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
              </Link>

              <Link
                to='/about'
                className='inline-flex items-center justify-center border border-stone-300 bg-white/80 hover:border-stone-900 hover:bg-white text-stone-800 px-6 py-2 rounded-full transition-all duration-300'
              >
                About us
              </Link>
            </div>

            {/* Subtle Stats Strip */}
            <div className='flex items-center justify-center lg:justify-start gap-6 sm:gap-10 mt-6 border-t border-stone-200/80 font-[garet]'>
              <div>
                <p className='text-lg sm:text-2xl font-bold text-stone-900'>50+</p>
                <p className='text-xs sm:text-sm text-stone-500'>Curated Recipes</p>
              </div>
              <div className='h-8 w-px bg-stone-200' />
              <div>
                <p className='text-lg sm:text-2xl font-bold text-stone-900'>7</p>
                <p className='text-xs sm:text-sm text-stone-500'>Meal Categories</p>
              </div>
              <div className='h-8 w-px bg-stone-200' />
              <div>
                <p className='text-lg sm:text-2xl font-bold text-stone-900'>4.8★</p>
                <p className='text-xs sm:text-sm text-stone-500'>Top Rated</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className='w-full lg:w-[46%] flex justify-center'>
            <div className='relative w-64 sm:w-80 md:w-96 lg:w-full max-w-lg aspect-square flex items-center justify-center'>
              {/* Soft circular backdrop behind plate */}
              <div className='absolute inset-6 rounded-full bg-amber-200/35 blur-2xl' />
              <img
                src={foodImage}
                className='relative w-full h-full object-contain drop-shadow-2xl hover:scale-[1.03] transition-transform duration-500'
                alt='Delicious food'
              />
            </div>
          </div>
        </div>
      </section>

      <Categories />
      <PopularRecipe />
      <QuickRecipe />
      <WhyUs />
    </div>
  )
}

export default Home