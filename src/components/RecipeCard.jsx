import { useContext } from 'react'
import { Link } from 'react-router'
import { BiHeart } from 'react-icons/bi'
import { FaHeart } from 'react-icons/fa'
import { RecipesContext } from '../context/RecipesContext'

const RecipeCard = ({ item, favouriteButtonClassName = '' }) => {
  const { favourite, toggleFavourite } = useContext(RecipesContext)
  const isFavourite = favourite.some((fav) => fav.id === item.id)

  return (
    <Link
      to={`/recipes/${item.id}`}
      className='group flex flex-col border border-stone-200/80 hover:border-amber-500/60 rounded-3xl overflow-hidden bg-white shadow-xs hover:shadow-xl hover:shadow-stone-900/5 hover:-translate-y-1 transition-all duration-300'
    >
      <div className='relative aspect-4/3 w-full overflow-hidden bg-stone-100'>
        <img
          src={item.image}
          alt={item.name}
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
        />

        <div className='absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent' />

        {item.rating && (
          <span className='absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-stone-800 font-[baltime] text-xs font-semibold shadow-xs'>
            ★ {item.rating}
          </span>
        )}

        {item.mealType?.[0] && (
          <span className='absolute bottom-3 left-3 bg-black/45 backdrop-blur-md border border-white/20 py-1 px-3 rounded-full text-white font-[baltime] text-xs tracking-wide'>
            {item.mealType[0]}
          </span>
        )}
      </div>

      <div className='p-4 sm:p-5 flex flex-col justify-between flex-1 gap-4'>
        <div className='flex items-start justify-between gap-3'>
          <h2 className='font-[garet] text-lg sm:text-xl font-bold text-stone-900 leading-snug group-hover:text-amber-700 transition-colors line-clamp-2'>
            {item.name}
          </h2>

          <button
            type='button'
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              toggleFavourite(item)
            }}
            aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer ${favouriteButtonClassName}`}
          >
            {isFavourite ? (
              <FaHeart className='text-red-500 text-base' />
            ) : (
              <BiHeart className='text-stone-600 text-xl hover:text-red-500' />
            )}
          </button>
        </div>

        <div className='flex items-center justify-between pt-3 border-t border-stone-100 text-xs sm:text-sm font-[baltime] text-stone-500 mt-auto'>
          {item.cookTimeMinutes !== undefined && (
            <span className='bg-stone-100 px-2.5 py-1 rounded-full text-stone-700'>
              ⏱ {item.cookTimeMinutes} mins
            </span>
          )}
          {item.difficulty && (
            <span className='capitalize text-amber-700 font-medium'>
              {item.difficulty}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default RecipeCard
