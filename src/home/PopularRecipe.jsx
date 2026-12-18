import React, { useContext } from 'react'
import { RecipesContext } from '../context/RecipesContext'
import { Link, useParams } from 'react-router'
import { GoClock } from 'react-icons/go'
import { LuUsers, LuArrowRight } from 'react-icons/lu'
import { FaStar } from 'react-icons/fa'

const PopularRecipe = () => {
    const { recipe } = useContext(RecipesContext)
    const { recipes } = useParams()

    const popularRecipe = recipe.filter((item) => item.rating >= 4.7).slice(1, 7)

    return (
        <section className='w-full bg-stone-50/70 px-4 sm:px-8 md:px-12 py-14 sm:py-20 md:py-24'>
            <div className='max-w-7xl mx-auto'>
                {/* Section Heading */}
                <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14'>
                    <div>
                        <span className='inline-block text-xs font-[garet] uppercase tracking-[0.2em] text-amber-600 font-semibold mb-2'>
                            Top Rated Picks
                        </span>
                        <h1 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] text-stone-900 tracking-tight'>
                            Crowd favorites
                        </h1>
                        <p className='text-sm sm:text-base md:text-lg font-[garet] text-stone-500 mt-2 max-w-xl'>
                            The recipes everyone loves, tested and rated by our community.
                        </p>
                    </div>

                    <Link
                        to='/recipes?type=popular'
                        className='group self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 bg-white text-stone-800 text-sm font-[garet] font-medium hover:border-amber-600 hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-xs'
                    >
                        <span>See all recipes</span>
                        <LuArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                    </Link>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'>
                    {popularRecipe.map((item, index) => (
                        <Link
                            key={item?.id || index}
                            to={`recipes/${item?.id}`}
                            className='group flex flex-col bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1.5 transition-all duration-300'
                        >
                            {/* Image Container */}
                            <div className='relative w-full h-56 sm:h-64 overflow-hidden bg-stone-100'>
                                <img
                                    src={item?.image}
                                    alt={item?.name || 'Recipe'}
                                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
                                />

                                {/* Subtle bottom gradient for badge legibility */}
                                <div className='absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent' />

                                {/* Floating Rating Pill (Top Right) */}
                                <div className='absolute top-3.5 right-3.5 flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm'>
                                    <FaStar className='w-3.5 h-3.5 fill-amber-400' />
                                    <span className='text-xs sm:text-sm font-[garet] font-bold text-stone-800'>
                                        {item?.rating}
                                    </span>
                                </div>

                                {/* Floating Cuisine Pill (Bottom Left) */}
                                {item?.cuisine && (
                                    <span className='absolute bottom-3.5 left-3.5 bg-black/45 backdrop-blur-md border border-white/20 py-1 px-3.5 rounded-full text-white font-[baltime] text-xs sm:text-sm tracking-wide'>
                                        {item?.cuisine}
                                    </span>
                                )}
                            </div>

                            {/* Card Content */}
                            <div className='flex flex-col flex-1 justify-between p-5 sm:p-6'>
                                <div>
                                    <div className='flex items-center gap-2'>
                                        <span className='w-1.5 h-1.5 rounded-full bg-amber-500' />
                                        <p className='font-[garet] text-amber-600 text-xs font-semibold uppercase tracking-widest'>
                                            {item?.difficulty}
                                        </p>
                                    </div>

                                    <h3 className='text-lg sm:text-xl font-[garet] font-bold text-stone-900 mt-1.5 line-clamp-2 group-hover:text-amber-700 transition-colors'>
                                        {item?.name}
                                    </h3>
                                </div>

                                {/* Meta Info Pills */}
                                <div className='flex items-center justify-between mt-5 pt-4 border-t border-stone-100 text-xs sm:text-sm text-stone-600 font-[garet]'>
                                    <div className='flex items-center gap-2.5'>
                                        <span className='inline-flex items-center gap-1.5 bg-stone-100 px-3 py-1.5 rounded-full'>
                                            <GoClock className='text-amber-600 shrink-0' />
                                            <span>{item?.cookTimeMinutes} mins</span>
                                        </span>

                                        <span className='inline-flex items-center gap-1.5 bg-stone-100 px-3 py-1.5 rounded-full'>
                                            <LuUsers className='text-amber-600 shrink-0' />
                                            <span>{item?.servings} servings</span>
                                        </span>
                                    </div>

                                    <span className='text-xs font-semibold text-stone-400 group-hover:text-amber-600 transition-colors'>
                                        View →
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
export default PopularRecipe