import React from 'react'
import { Link } from 'react-router'
import { LuArrowRight } from 'react-icons/lu'

const About = () => {
    return (
        <main className='min-h-screen w-full bg-stone-50/70 pt-24 sm:pt-28 pb-20 px-4 sm:px-8 md:px-12'>
            {/* Editorial Hero Section */}
            <section className='max-w-7xl mx-auto'>
                <div className='flex flex-col items-center justify-center text-center max-w-3xl mx-auto'>
                    <span className='inline-block text-xs font-[garet] uppercase tracking-[0.10em] text-amber-600 font-semibold mb-2'>
                        Welcome to Culinary Hub
                    </span>

                    <h1 className='text-3xl sm:text-5xl md:text-4xl font-[garet] text-stone-900 tracking-tight leading-[1.11]'>
                        A little <span className='font-[baltime] text-amber-700 font-normal'>love</span> for food,
                        <span className='block mt-1'>
                            a lot of <span className='font-[baltime] text-amber-700 font-normal'>love</span> for life.
                        </span>
                    </h1>

                    <p className='text-sm sm:text-base md:text-xs font-[garet] text-stone-500 mt-4 max-w-xl mx-auto leading-relaxed'>
                        A place where delicious recipes, beautiful moments, and the simple joy of cooking come together.
                    </p>
                </div>

                {/* Staggered 3-Photo Editorial Collage */}
                <div className='max-w-6xl mx-auto mt-12 sm:mt-10 grid grid-cols-12 gap-3.5 sm:gap-6 items-center'>
                    {/* Left Image: Cooking in Kitchen */}
                    <div className='col-span-5 sm:col-span-4 group overflow-hidden rounded-2xl shadow-md bg-stone-200'>
                        <img
                            src='https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900'
                            alt='Cooking in a bright modern kitchen'
                            className='w-full h-64 sm:h-92.5 lg:h-107.5 object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
                        />
                    </div>

                    {/* Center Hero Image: Plated Feast */}
                    <div className='col-span-7 sm:col-span-5 group overflow-hidden rounded-2xl shadow-xl bg-stone-200'>
                        <img
                            src='https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900'
                            alt='Grilled skewers and homemade dips platter'
                            className='w-full h-80 sm:h-112.5 lg:h-130 object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
                        />
                    </div>

                    {/* Right Column: Flat-Lay Image + Handwritten Note */}
                    <div className='col-span-12 sm:col-span-3 flex flex-row sm:flex-col items-center gap-4 sm:gap-0 mt-2 sm:mt-0'>
                        <div className='w-1/2 sm:w-full group overflow-hidden rounded-2xl shadow-md bg-stone-200'>
                            <img
                                src='https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700'
                                alt='Fresh salad bowl with avocado and herbs'
                                className='w-full h-44 sm:h-56 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
                            />
                        </div>

                        <div className='w-1/2 sm:w-full text-center sm:mt-6 px-2'>
                            <p className='font-[kyrilla] text-2xl sm:text-3xl italic text-stone-600'>
                                Made with love ♡
                            </p>
                            <span className='block w-10 h-0.5 bg-amber-400/80 mx-auto mt-2 rounded-full' />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className='max-w-5xl mx-auto mt-20 sm:mt-28 pt-14 border-t border-stone-200/80'>
                <div className='grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start'>
                    <div className='md:col-span-5'>
                        <span className='inline-block text-xs font-[garet] uppercase tracking-[0.2em] text-amber-600 font-semibold mb-2'>
                            Our Story
                        </span>
                        <h2 className='text-2xl sm:text-3xl md:text-4xl font-[garet] text-stone-900 leading-snug'>
                            Cooking is better when it&apos;s shared.
                        </h2>
                    </div>

                    <div className='md:col-span-7 space-y-4 font-[garet] text-sm sm:text-base text-stone-600 leading-relaxed'>
                        <p>
                            Culinary Hub started with a simple idea: everyday cooking shouldn&apos;t feel complicated or rushed. Whether you&apos;re whipping up a 15-minute weekday dinner or hosting friends over the weekend, great food brings people closer.
                        </p>
                        <p>
                            Every recipe in our collection is chosen for honest ingredients, clear steps, and bold, comforting flavours you&apos;ll want to make again and again.
                        </p>

                        <div className='pt-4'>
                            <Link
                                to='/recipes'
                                className='group inline-flex items-center gap-2.5 bg-stone-900 hover:bg-amber-600 text-white px-6 py-3 rounded-full text-sm font-medium shadow-sm hover:shadow-lg transition-all duration-300'
                            >
                                <span>Explore Our Recipes</span>
                                <LuArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default About