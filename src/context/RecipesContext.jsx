import { createContext, useEffect, useState } from "react"
import { IoIosFastforward } from "react-icons/io"

export const RecipesContext = createContext()

export const RecipeProvider = ({ children }) => {
    const [recipe, setRecipe] = useState([])
    const [favourite, setFavourite] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const getRecipes = async () => {
            try {
                const res = await fetch('https://dummyjson.com/recipes')

                if (!res.ok) {
                    throw new Error(`HTTPS Error: ${res.status}`)
                }

                const data = await res.json()
                // console.log(data)
                setRecipe(data.recipes)
            } catch (error) {
                setError(error.message)
                console.log(error);
            } finally{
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
                setFavourite
            }}
        >
            {children}
        </RecipesContext.Provider>
    )
}