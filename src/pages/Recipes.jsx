import { useContext } from 'react'
import { useSearchParams } from 'react-router'
import { RecipesContext } from '../context/RecipesContext'
import RecipeCard from '../components/RecipeCard'

const Recipes = () => {
  const {
    recipe = [],
    loading,
    error,
    search = '',
  } = useContext(RecipesContext)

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

  if (search && search.trim() !== '') {
    const query = search.toLowerCase().trim()
    displayRecipes = displayRecipes.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.cuisine?.toLowerCase().includes(query)
    )
  }

  if (loading) {
    return (
      <section className='min-h-screen bg-stone-50/70 px-5 sm:px-8 md:px-10 pt-28 pb-16 flex items-center justify-center'>
        <p className='font-[garet] text-lg text-stone-500 animate-pulse'>
          Loading delicious recipes...
        </p>
      </section>
    )
  }

  if (error) {
    return (
      <section className='min-h-screen bg-stone-50/70 px-5 sm:px-8 md:px-10 pt-28 pb-16 flex items-center justify-center'>
        <p className='font-[garet] text-lg text-red-600'>
          Something went wrong loading recipes.
        </p>
      </section>
    )
  }

  return (
    <section className='min-h-screen w-full bg-stone-50/70 px-4 sm:px-8 md:px-12 pt-24 sm:pt-28 pb-20'>
      <div className='max-w-7xl mx-auto'>
        {/* Header & Active Filter Status */}
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12'>
          <div>
            <span className='inline-block text-xs font-[garet] uppercase tracking-[0.2em] text-amber-600 font-semibold mb-2'>
              Culinary Hub Catalog
            </span>
            <h1 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] text-stone-900 tracking-tight'>
              {pageTitle}
            </h1>
            <p className='text-sm sm:text-base md:text-lg font-[garet] text-stone-500 mt-2'>
              {pageSubtitle}
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-3 self-start md:self-auto'>
            <span className='text-xs sm:text-sm font-[baltime] text-stone-600 bg-white border border-stone-200/80 px-4 py-1.5 rounded-full shadow-xs'>
              {displayRecipes.length} {displayRecipes.length === 1 ? 'Recipe' : 'Recipes'}
            </span>

            {(type || categoryName) && (
              <button
                type='button'
                onClick={() => setSearchParams({})}
                className='text-xs sm:text-sm font-[baltime] bg-white border border-stone-300 hover:border-amber-600 hover:text-amber-700 px-4 py-1.5 rounded-full transition-colors cursor-pointer'
              >
                Clear Filter ✕
              </button>
            )}
          </div>
        </div>

        {displayRecipes.length === 0 ? (
          <div className='bg-white border border-stone-200/80 rounded-3xl p-10 sm:p-14 text-center my-10 shadow-xs'>
            <h2 className='font-[garet] text-2xl text-stone-900 mb-2'>No recipes found</h2>
            <p className='font-[baltime] text-stone-500 mb-6 max-w-md mx-auto'>
              We couldn&apos;t find any dishes matching your search or filter right now.
            </p>
            <button
              type='button'
              onClick={() => setSearchParams({})}
              className='bg-stone-900 hover:bg-amber-600 text-white transition-colors font-[kyrilla] px-6 py-2.5 rounded-full cursor-pointer'
            >
              View All Recipes
            </button>
          </div>
        ) : (
          /* Catalog Grid */
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {displayRecipes.map((item) => (
              <RecipeCard
                key={item.id}
                item={item}
                favouriteButtonClassName='hover:bg-amber-100'
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Recipes