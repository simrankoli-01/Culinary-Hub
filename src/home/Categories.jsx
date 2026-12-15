import React, { useContext } from 'react'
import { RecipesContext } from '../context/RecipesContext'

const Categories = () => {
    const { recipe, loading, error } = useContext(RecipesContext)
    const categories = ['Dinner', 'Lunch', 'Snack', 'Side-dish', 'Breakfast', 'Dessert']

    const newRecipe = categories.map((category) => {
        return recipe.find((item) => item.mealType.includes(category))
    }).filter(Boolean)
    console.log(newRecipe)

    return (
        <section className='min-h-screen px-5 sm:px-8 md:px-10 py-16 md:py-20'>

            {/* Section Heading */}
            <div className='mb-8 md:mb-12 text-center md:text-left'>
                <h1 className='text-3xl sm:text-4xl md:text-5xl capitalize font-[garet] tracking-wider'>
                    Explore by Taste
                </h1>

                <h3 className='text-sm sm:text-base md:text-lg font-[garet] text-black/60 mt-2'>
                    Find something delicious for every craving.
                </h3>
            </div>

            <div className='grid grid-cols-2 bg-amber-300 w-full h-full sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
                {newRecipe.map((item) => (
                    <div className='bg-red-200'>
                        <img src={item?.image} className='object-cover rounded-2xl' alt={item.name} />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Categories