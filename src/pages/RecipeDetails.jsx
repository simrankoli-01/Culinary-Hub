import React, { useContext } from 'react'
import { useParams, Link } from 'react-router'
import { RecipesContext } from '../context/RecipesContext'
import { FaHeart, FaStar, FaClock, FaUtensils } from 'react-icons/fa'
import { LuChefHat, LuUsers } from 'react-icons/lu'

const RecipeDetails = () => {
  const { id } = useParams()
  const { recipe = [], loading, error, favourite = [], setFavourite } = useContext(RecipesContext)
  const item = recipe.find((r) => r.id === Number(id))

  if (loading || error || !item) {
    return (
      <div className="min-h-screen bg-[#FAF7F1] flex flex-col items-center justify-center gap-3 px-4 text-center font-[garet]">
        <p className="text-lg text-[#51483F]">{loading ? 'Loading recipe...' : error ? 'Something went wrong!' : 'Recipe Not Found!'}</p>
        {!loading && <Link to="/recipes" className="px-5 py-2 rounded-full bg-[#A66D48] text-white text-sm">Explore Recipes</Link>}
      </div>
    )
  }

  const isFav = favourite.some((f) => f.id === item.id)
  const toggleFav = () => setFavourite((prev) => (isFav ? prev.filter((f) => f.id !== item.id) : [...prev, item]))
  const stats = [
    { icon: FaClock, label: 'Prep Time', val: `${item.prepTimeMinutes} mins` },
    { icon: FaUtensils, label: 'Cook Time', val: `${item.cookTimeMinutes} mins` },
    { icon: LuChefHat, label: 'Difficulty', val: item.difficulty },
  ]

  return (
    <main className="min-h-screen bg-[#FAF7F1] px-4 sm:px-8 md:px-12 pt-24 sm:pt-28 pb-20">
      <div className="max-w-6xl mx-auto">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center mb-16 sm:mb-20">
          <div className="relative overflow-hidden rounded-[28px] shadow-md">
            <img src={item.image} alt={item.name} className="w-full h-72 sm:h-[440px] object-cover" />
            <button onClick={toggleFav} aria-label="Toggle favourite" className="absolute top-4 right-4 w-11 h-11 bg-white/95 rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-105 transition-transform">
              <FaHeart size={18} className={isFav ? 'text-red-500' : 'text-stone-300'} />
            </button>
            <span className="absolute bottom-4 left-4 bg-white/95 px-4 py-1.5 rounded-full text-xs sm:text-sm font-[baltime] text-[#302B25] shadow-xs">{item.cuisine}</span>
          </div>

          <div className="flex flex-col gap-4 sm:gap-5">
            <p className="text-xs sm:text-sm uppercase tracking-[3px] text-[#B77950] font-[garet]">A little taste of happiness</p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-[baltime] text-[#302B25] leading-tight">{item.name}</h1>
            <div className="flex items-center gap-2 text-amber-500 text-sm">
              <FaStar /> <span className="text-[#302B25] font-[garet] font-semibold">{item.rating}</span>
              <span className="text-[#777067]">({item.reviewCount} reviews)</span>
            </div>

            <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#DED6CA]">
              {stats.map(({ icon: Icon, label, val }) => (
                <div key={label}>
                  <Icon className="text-[#B77950] text-lg mb-1.5" />
                  <p className="text-xs text-[#94897D]">{label}</p>
                  <p className="font-[garet] text-xs sm:text-sm text-[#302B25] font-medium capitalize">{val}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2.5 text-sm font-[garet] text-[#51483F]">
              <LuUsers className="text-[#B77950] text-lg" /> <span>Serves {item.servings} people</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 mb-16 sm:mb-20">
          <div className="bg-[#F1E9DC] rounded-[28px] p-6 sm:p-8 h-fit">
            <p className="text-xs uppercase tracking-[3px] text-[#B77950] mb-2">What you&apos;ll need</p>
            <h2 className="text-2xl sm:text-3xl font-[kyrilla] text-[#302B25] mb-1">Ingredients</h2>
            <p className="text-xs sm:text-sm text-[#94897D] mb-6">Everything you need for this delicious recipe.</p>
            <div className="flex flex-col gap-3.5">
              {item.ingredients.map((ing, i) => (
                <label key={i} className="flex items-center gap-3 border-b border-[#DCD0BF] pb-3.5 last:border-none last:pb-0 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 accent-[#B77950] shrink-0 peer" />
                  <span className="text-sm font-[baltime] text-[#51483F] group-hover:text-[#B77950] peer-checked:line-through peer-checked:opacity-50 transition-all">{ing}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[3px] text-[#B77950] mb-2">Let&apos;s get cooking</p>
            <h2 className="text-2xl sm:text-4xl font-[kyrilla] text-[#302B25] mb-2">Step by Step</h2>
            <p className="text-xs sm:text-sm text-[#94897D] mb-8">Follow these simple steps to create something delicious.</p>
            <div className="flex flex-col gap-6">
              {item.instructions.map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-white/60 p-4 rounded-2xl border border-[#EAE0D0]">
                  <span className="shrink-0 w-10 h-10 rounded-full bg-[#E9D7C2] flex items-center justify-center text-[#A66D48] font-[garet] text-sm font-semibold">{idx + 1}</span>
                  <p className="text-base sm:text-lg font-[garet] text-[#302B25] leading-relaxed pt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#EBDCCB] rounded-[28px] px-6 py-10 sm:py-12 text-center">
          <p className="text-xs tracking-[3px] uppercase text-[#A66D48] mb-2">Made with love</p>
          <h2 className="text-2xl sm:text-4xl font-[kyrilla] text-[#302B25] mb-3">Good food brings us together.</h2>
          <p className="text-sm sm:text-base text-[#777067] font-[baltime] mb-6">Discover more delicious recipes for your next cooking adventure.</p>
          <Link to="/recipes" className="inline-flex px-7 py-3 rounded-full bg-[#A66D48] text-white text-sm font-[garet] hover:bg-[#805137] transition-colors">Explore More Recipes →</Link>
        </section>
      </div>
    </main>
  )
}

export default RecipeDetails