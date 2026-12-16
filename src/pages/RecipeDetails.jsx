import React from 'react'
import { useParams, useSearchParams } from 'react-router'

const RecipeDetails = () => {
    const {id} = useParams()

  return (
    <div className='bg-violet-200 min-h-screen'>RecipeDetails</div>
  )
}

export default RecipeDetails