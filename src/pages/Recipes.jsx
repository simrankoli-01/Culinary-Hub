import React, { useContext } from 'react'
import { useSearchParams } from 'react-router'
import { RecipesContext } from '../context/RecipesContext'

const Recipes = () => {
  const { recipe } = useContext(RecipesContext)
  const [searchParams] = useSearchParams()
  const type = searchParams.get('type')
  const categoryName = searchParams.get('category')

  let displayRecipes = recipe

  if (type === 'popular') {
    displayRecipes.filter((item) => item.rating >= 4.7)
  } else if (type === 'quickrecipes') {
    displayRecipes.filter((item) => item.cookTimeMinutes <= 15)
  } else if (categoryName) {
    displayedRecipes = recipe.filter(
      item => item.mealType.includes(categoryName)
    )
  } 

  return (
      <div>
            {displayRecipes.map(item => (
                <div key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <h2>{item.name}</h2>
                </div>
            ))}
        </div>
  )
}

export default Recipes