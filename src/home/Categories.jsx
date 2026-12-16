import React, { useContext } from 'react'
import { RecipesContext } from '../context/RecipesContext'
import { Link, useParams } from 'react-router'
import { LuArrowUpRight } from 'react-icons/lu'

const Categories = () => {
    const {categoryName} = useParams()
    const { recipe = [], loading } = useContext(RecipesContext)
    const categories = ['Dinner', 'Lunch', 'Snack', 'Side Dish', 'Breakfast', 'Dessert', 'Beverage']

    const categoryCards = categories
        .map((category) => {
            const matchingRecipes = recipe.filter((item) =>
                item?.mealType?.includes(category)
            )
            return {
                category,
                recipe: matchingRecipes[0],
                count: matchingRecipes.length,
            }
        })
        .filter((item) => item.recipe)

    return (
        <section className='w-full bg-white px-4 sm:px-8 md:px-12 py-14 sm:py-20 md:py-24'>
            <div className='max-w-7xl mx-auto'>
                {/* Section Heading */}
                <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14'>
                    <div>
                        <span className='inline-block text-xs font-[garet] uppercase tracking-[0.2em] text-amber-600 font-semibold mb-2'>
                            Curated Collections
                        </span>
                        <h1 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] text-stone-900 tracking-tight'>
                            Explore by Taste
                        </h1>
                        <p className='text-sm sm:text-base md:text-lg font-[garet] text-stone-500 mt-2 max-w-xl'>
                            Find something delicious for every craving, from quick snacks to hearty dinners.
                        </p>
                    </div>
                </div>

                {/* Loading Skeletons */}
                {loading ? (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'>
                        {Array.from({ length: 7 }).map((_, idx) => (
                            <div
                                key={idx}
                                className={`h-56 sm:h-64 rounded-3xl bg-stone-200/70 animate-pulse ${
                                    idx === 0 ? 'lg:col-span-2' : ''
                                }`}
                            />
                        ))}
                    </div>
                ) : (
                    /* Responsive Bento Grid (7 items fill 2 clean rows on lg:grid-cols-4) */
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'>
                        {categoryCards.map((item, index) => (
                            <Link
                                to={`/recipes?category=${item?.category}`}
                                key={item.category}
                                className={`group relative h-56 sm:h-64 rounded-3xl border border-stone-200/80 overflow-hidden bg-stone-100 shadow-xs hover:shadow-xl hover:shadow-stone-900/10 hover:-translate-y-1.5 transition-all duration-300 ${
                                    index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                                }`}
                            >
                                {/* Category Cover Image */}
                                <img
                                    src={item?.recipe?.image}
                                    alt={item.category}
                                    className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
                                />

                                {/* Dark Gradient Overlay for Text Contrast */}
                                <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent' />

                                {/* Top-Right Interactive Arrow Pill */}
                                <div className='absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-stone-800 shadow-sm group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300'>
                                    <LuArrowUpRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                                </div>

                                {/* Bottom Content */}
                                <div className='absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2'>
                                    <div>
                                        <span className='inline-block bg-black/45 backdrop-blur-md border border-white/20 py-1 px-3.5 rounded-full text-white font-[baltime] text-sm sm:text-base tracking-wide'>
                                            {item.category}
                                        </span>
                                        <p className='text-xs font-[garet] text-white/80 mt-2 pl-1'>
                                            {item.count} {item.count === 1 ? 'recipe' : 'recipes'}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default Categories