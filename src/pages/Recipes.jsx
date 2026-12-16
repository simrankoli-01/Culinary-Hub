import React, { useContext } from 'react'
import { Link, useSearchParams } from 'react-router'
import { RecipesContext } from '../context/RecipesContext'

const Recipes = () => {
  const { recipe = [], loading, error } = useContext(RecipesContext)
  const [searchParams, setSearchParams] = useSearchParams()
  const type = searchParams.get('type')
  const categoryName = searchParams.get('category')

  let displayRecipes = recipe
  let pageTitle = 'All Recipes'
  let pageSubtitle = 'Browse our full collection of curated dishes for every kitchen.'

  if (type === 'popular') {
    displayRecipes = recipe.filter((item) => item.rating >= 4.7)
    pageTitle = 'Popular Favorites'
    pageSubtitle = 'Top-rated dishes loved by our community.'
  } else if (type === 'quickrecipes') {
    displayRecipes = recipe.filter((item) => item.cookTimeMinutes <= 15)
    pageTitle = 'Quick Recipes'
    pageSubtitle = 'Delicious meals ready in 15 minutes or less.'
  } else if (categoryName) {
    displayRecipes = recipe.filter((item) => item.mealType?.includes(categoryName))
    pageTitle = `${categoryName} Recipes`
    pageSubtitle = `Handpicked ${categoryName.toLowerCase()} ideas to satisfy your cravings.`
  }

  if (loading) {
    return (
      <section className='min-h-screen px-5 sm:px-8 md:px-10 pt-28 pb-16 flex items-center justify-center'>
        <p className='font-[garet] text-lg text-black/60 animate-pulse'>Loading delicious recipes...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className='min-h-screen px-5 sm:px-8 md:px-10 pt-28 pb-16 flex items-center justify-center'>
        <p className='font-[garet] text-lg text-red-600'>Something went wrong loading recipes.</p>
      </section>
    )
  }

  return (
    <section className='min-h-screen w-full px-5 sm:px-8 md:px-10 pt-28 pb-20'>
      {/* Header & Active Filter Status */}
      <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12'>
        <div>
          <h1 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] tracking-wider'>
            {pageTitle}
          </h1>
          <p className='text-sm sm:text-base md:text-lg font-[garet] text-black/60 mt-2'>
            {pageSubtitle}
          </p>
        </div>

        <div className='flex items-center gap-3 self-start md:self-auto'>
          <span className='text-xs sm:text-sm font-[baltime] text-black/60 bg-black/5 px-3.5 py-1.5 rounded-full'>
            {displayRecipes.length} {displayRecipes.length === 1 ? 'Recipe' : 'Recipes'}
          </span>

          {(type || categoryName) && (
            <button
              onClick={() => setSearchParams({})}
              className='text-xs sm:text-sm font-[baltime] border border-black/20 hover:border-amber-600 hover:text-amber-700 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer'
            >
              Clear Filter ✕
            </button>
          )}
        </div>
      </div>

      {displayRecipes.length === 0 ? (
        <div className='border border-black/10 rounded-2xl p-12 text-center my-10'>
          <h2 className='font-[garet] text-2xl mb-2'>No recipes found</h2>
          <p className='font-[baltime] text-black/60 mb-6'>
            We couldn't find any dishes matching this filter right now.
          </p>
          <button
            onClick={() => setSearchParams({})}
            className='border border-black hover:border-amber-700 hover:text-amber-700 transition-colors font-[kyrilla] px-5 py-2 rounded-2xl cursor-pointer'
          >
            View All Recipes
          </button>
        </div>
      ) : (
        /* Catalog Grid */
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {displayRecipes.map((item) => (
            <Link
              to={`/recipes/${item.id}`}
              key={item.id}
              className='group flex flex-col border border-black/15 hover:border-amber-500/70 rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-md transition-all duration-300'
            >
              {/* Image Container */}
              <div className='relative aspect-[4/3] w-full overflow-hidden bg-black/5'>
                <img
                  src={item.image}
                  alt={item.name}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                />

                {/* Top Badges */}
                {item.rating && (
                  <span className='absolute top-3 right-3 bg-black/55 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full text-white font-[baltime] text-xs'>
                    ★ {item.rating}
                  </span>
                )}

                {item.mealType?.[0] && (
                  <span className='absolute bottom-3 left-3 bg-black/45 backdrop-blur-md border border-white/20 py-1 px-3 rounded-full text-white font-[baltime] text-xs tracking-wide'>
                    {item.mealType[0]}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className='p-4 sm:p-5 flex flex-col justify-between flex-1 gap-3'>
                <h2 className='font-[garet] text-lg sm:text-xl leading-snug group-hover:text-amber-700 transition-colors line-clamp-2'>
                  {item.name}
                </h2>

                <div className='flex items-center justify-between pt-2 border-t border-black/10 text-xs sm:text-sm font-[baltime] text-black/60'>
                  {item.cookTimeMinutes !== undefined && (
                    <span>⏱ {item.cookTimeMinutes} mins</span>
                  )}
                  {item.difficulty && (
                    <span className='capitalize'>{item.difficulty}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default Recipes