import { useContext } from 'react'
import { RecipesContext } from '../context/RecipesContext'
import { Link } from 'react-router'
import { LuArrowRight, LuHeart } from 'react-icons/lu'
import RecipeCard from '../components/RecipeCard'

const Favorite = () => {
    const { favourite = [] } = useContext(RecipesContext)

    return (
        <section className='min-h-screen w-full bg-stone-50/70 px-4 sm:px-8 md:px-12 pt-24 sm:pt-28 pb-20'>
            <div className='max-w-7xl mx-auto'>
                {/* Header */}
                <div className='flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14'>
                    <div>
                        <span className='inline-block text-xs font-[garet] uppercase tracking-[0.2em] text-amber-600 font-semibold mb-2'>
                            Your Personal Cookbook
                        </span>
                        <h1 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] text-stone-900 tracking-tight'>
                            Your Favorites
                        </h1>
                        <p className='text-sm sm:text-base md:text-lg font-[garet] text-stone-500 mt-2 max-w-xl'>
                            All your favourite flavours, gathered in one delicious place.
                        </p>
                    </div>

                    <div className='flex flex-wrap items-center gap-3 self-start sm:self-auto'>
                        {favourite.length > 0 && (
                            <span className='text-xs sm:text-sm font-[baltime] text-stone-600 bg-white border border-stone-200/80 px-4 py-2 rounded-full shadow-xs'>
                                {favourite.length} {favourite.length === 1 ? 'Saved Dish' : 'Saved Dishes'}
                            </span>
                        )}

                        <Link
                            to='/recipes'
                            className='group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-stone-300 bg-white text-stone-800 text-sm font-[garet] font-medium hover:border-amber-600 hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-xs'
                        >
                            <span>See all recipes</span>
                            <LuArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                        </Link>
                    </div>
                </div>

                {/* Empty State vs Saved Grid */}
                {favourite.length === 0 ? (
                    <div className='bg-white border border-stone-200/80 rounded-3xl p-10 sm:p-16 text-center my-6 shadow-xs'>
                        <div className='w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200/70 flex items-center justify-center mx-auto mb-5'>
                            <LuHeart className='w-6 h-6 text-rose-500' />
                        </div>

                        <h2 className='font-[garet] text-2xl sm:text-3xl text-stone-900 mb-2'>
                            Your cookbook is waiting!
                        </h2>
                        <p className='font-[baltime] text-stone-500 mb-7 max-w-md mx-auto text-sm sm:text-base'>
                            You haven&apos;t saved any recipes yet. Find something delicious and tap the heart to save it here.
                        </p>

                        <Link
                            to='/recipes'
                            className='group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 hover:bg-amber-600 text-white text-sm font-[garet] font-medium transition-all duration-300 shadow-xs'
                        >
                            <span>Add recipes</span>
                            <LuArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
                        </Link>
                    </div>
                ) : (
                    /* Saved Favorites Grid */
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                        {favourite.map((item) => (
                            <RecipeCard
                                key={item.id}
                                item={item}
                                favouriteButtonClassName='bg-rose-50 hover:bg-rose-100'
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>

    )
}

export default Favorite