import React, { useContext } from 'react'
import { RecipesContext } from '../context/RecipesContext'
import { Link, useParams } from 'react-router'
import { GoClock } from 'react-icons/go'
import { LuUsers, LuArrowRight, LuZap } from 'react-icons/lu'
import { FaStar } from 'react-icons/fa'

const QuickRecipe = () => {
    const { recipe = [] } = useContext(RecipesContext)

    const quickRecipes = recipe
        .filter((item) => item?.cookTimeMinutes <= 15)
        .slice(0, 6)

    return (
        <section className='w-full bg-white px-4 sm:px-8 md:px-12 py-14 sm:py-20 md:py-24'>
            <div className='max-w-7xl mx-auto'>
                {/* Section Heading */}
                <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14'>
                    <div>
                        <div className='inline-flex items-center gap-1.5 text-xs font-[garet] uppercase tracking-[0.2em] text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full font-semibold mb-3'>
                            <LuZap className='w-3.5 h-3.5 text-emerald-600 fill-emerald-600' />
                            <span>Ready in 15 Mins or Less</span>
                        </div>

                        <h1 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] text-stone-900 tracking-tight'>
                            Hungry but in a Hurry?
                        </h1>

                        <p className='text-sm sm:text-base md:text-lg font-[garet] text-stone-500 mt-2 max-w-xl'>
                            Delicious meals don&apos;t have to take hours. Whip up these fast, flavour-packed dishes in minutes.
                        </p>
                    </div>

                    <Link
                        to='/recipes?type=quickrecipes'
                        className='group self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 bg-stone-50 text-stone-800 text-sm font-[garet] font-medium hover:border-emerald-600 hover:bg-emerald-600 hover:text-white transition-all duration-300'
                    >
                        <span>Browse fast meals</span>
                        <LuArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                    </Link>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6'>
                    {quickRecipes.map((item, index) => (
                        <Link
                            key={item?.id || index}
                            to={`/recipes/${item?.id}`}
                            className='group flex flex-col sm:flex-row bg-stone-50/70 hover:bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 transition-all duration-300'
                        >
                            {/* Left / Top Image Container */}
                            <div className='relative w-full sm:w-48 md:w-56 h-52 sm:h-auto shrink-0 overflow-hidden bg-stone-100'>
                                <img
                                    src={item?.image}
                                    alt={item?.name || 'Quick Recipe'}
                                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
                                />
                                <div className='absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent' />

                                {/* Speed Time Badge */}
                                <div className='absolute top-3 left-3 inline-flex items-center gap-1 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-[garet] font-bold shadow-sm'>
                                    <LuZap className='w-3 h-3 fill-white' />
                                    <span>{item?.cookTimeMinutes} min</span>
                                </div>

                                {/* Cuisine Tag */}
                                {item?.cuisine && (
                                    <span className='absolute bottom-3 left-3 bg-black/45 backdrop-blur-md border border-white/20 py-0.5 px-3 rounded-full text-white font-[baltime] text-xs tracking-wide'>
                                        {item?.cuisine}
                                    </span>
                                )}
                            </div>

                            {/* Right / Bottom Card Details */}
                            <div className='flex flex-col flex-1 justify-between p-5 sm:p-6'>
                                <div>
                                    <div className='flex items-center justify-between gap-2'>
                                        <span className='font-[garet] text-emerald-700 text-xs font-semibold uppercase tracking-widest'>
                                            {item?.difficulty || 'Easy'}
                                        </span>

                                        <div className='flex items-center gap-1 text-xs font-[garet] font-bold text-stone-800'>
                                            <FaStar className='w-3.5 h-3.5 fill-amber-400' />
                                            <span>{item?.rating}</span>
                                        </div>
                                    </div>

                                    <h3 className='text-lg sm:text-xl font-[garet] font-bold text-stone-900 mt-1.5 line-clamp-2 group-hover:text-emerald-700 transition-colors'>
                                        {item?.name}
                                    </h3>
                                </div>

                                {/* Bottom Meta Row */}
                                <div className='flex items-center justify-between mt-4 pt-3.5 border-t border-stone-200/70 text-xs sm:text-sm text-stone-600 font-[garet]'>
                                    <div className='flex items-center gap-2'>
                                        <span className='inline-flex items-center gap-1.5 bg-white border border-stone-200/80 px-2.5 py-1 rounded-full'>
                                            <GoClock className='text-emerald-600 shrink-0' />
                                            <span>{item?.cookTimeMinutes}m cook</span>
                                        </span>

                                        <span className='inline-flex items-center gap-1.5 bg-white border border-stone-200/80 px-2.5 py-1 rounded-full'>
                                            <LuUsers className='text-emerald-600 shrink-0' />
                                            <span>{item?.servings} servings</span>
                                        </span>
                                    </div>

                                    <span className='inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 group-hover:translate-x-0.5 transition-transform'>
                                        Cook now <LuArrowRight className='w-3.5 h-3.5' />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default QuickRecipe