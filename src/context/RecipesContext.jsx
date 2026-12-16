import { createContext, useEffect, useState } from "react"
export const RecipesContext = createContext()

export const RecipeProvider = ({ children }) => {
    const [recipe, setRecipe] = useState([])
    const [favourite, setFavourite] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const res = await fetch('/api/dummyjson/recipes')

                if (!res.ok) {
                    throw new Error(`HTTPS Error: ${res.status}`)
                }

                const data = await res.json()
                setRecipe(Array.isArray(data.recipes) ? data.recipes : [])
                setError(null)
            } catch (error) {
                setError(error.message)
                setRecipe([])
            } finally {
                setLoading(false)
            }
        }

        getRecipes()
    }, [])
    return (
        <RecipesContext.Provider
            value={{
                recipe,
                setRecipe,
                favourite,
                setFavourite,
                loading,
                error
            }}
        >
            {children}
        </RecipesContext.Provider>
    )
}