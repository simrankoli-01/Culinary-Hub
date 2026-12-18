import { Route, Routes } from "react-router"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Recipes from "./pages/Recipes"
import RecipeDetails from "./pages/RecipeDetails"
import Footer from "./components/Footer"
import About from "./pages/About"
import Favorite from "./pages/Favorite"

function App() {

  return (
   <main className="w-full h-screen">
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/recipes" element={<Recipes />}></Route>
      <Route path="/recipes/:id" element={<RecipeDetails />}></Route>
      <Route path="/about" element={<About />}></Route>
      <Route path="/favorites" element={<Favorite />}></Route>
    </Routes>

    <Footer />
   </main>
  )
}

export default App
