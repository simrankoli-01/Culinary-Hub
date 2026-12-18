import { createContext, useEffect, useState } from "react"
export const RecipesContext = createContext()

export const RecipeProvider = ({ children }) => {

    const [favourite, setFavourite] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('favouriteRecipes')) || []
        } catch {
            return []
        }
    })

    const [recipe, setRecipe] = useState([])
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const toggleFavourite = (item) => {
        setFavourite((previous) => {
            const isFavourite = previous.some((fav) => fav.id === item.id)

            return isFavourite
                ? previous.filter((fav) => fav.id !== item.id)
                : [...previous, item]
        })
    }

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

    // Save favourites whenever the array changes
    useEffect(() => {
        localStorage.setItem('favouriteRecipes', JSON.stringify(favourite))
    }, [favourite])
    return (
        <RecipesContext.Provider
            value={{
                recipe,
                setRecipe,
                favourite,
                setFavourite,
                toggleFavourite,
                loading,
                error,
                search,
                setSearch
            }}
        >
            {children}
        </RecipesContext.Provider>
    )
}