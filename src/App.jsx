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
      <Route path="/Home" element={<Home />}></Route>
      <Route path="/Recipes" element={<Recipes />}></Route>
      <Route path="/Recipe/:id" element={<RecipeDetails />}></Route>
    </Routes>
   </main>
  )
}

export default App
