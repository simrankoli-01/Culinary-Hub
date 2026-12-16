import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Recipes from "./pages/Recipes"
import RecipeDetails from "./pages/RecipeDetails"

function App() {

  return (
   <main className="w-full h-screen">
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/recipes" element={<Recipes />}></Route>
      <Route path="/recipe/:id" element={<RecipeDetails />}></Route>
    </Routes>
   </main>
  )
}

export default App
