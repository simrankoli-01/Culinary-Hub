import React, { useContext } from 'react'
import { RecipesContext } from '../context/RecipesContext'

const Categories = () => {
    const {recipe} = useContext(RecipesContext)
    // console.log(recipe)
    const newItem = recipe.filter((item) => {
        if(item.mealType === 'Dinner') {
            console.log(item)
        }
    })

    console.log(newItem)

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

      {/* Category Grid */}
      <div className='grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>

      </div>
    </section>
  )
}

export default Categories