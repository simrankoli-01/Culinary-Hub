import React, { useContext, useState } from 'react'
// import Cheflogo from '../assets/Chef_Logo.png'
import {CiSearch} from 'react-icons/ci'
import { FiMenu, FiX } from 'react-icons/fi'
import { Link } from 'react-router'
import { RecipesContext } from '../context/RecipesContext'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { search, setSearch } = useContext(RecipesContext)

  const changeHandler = (e) =>{
    setSearch(e.target.value)
  }

  return (
    <nav className='fixed top-0 left-0 z-50 w-full py-3 px-5 md:px-10 bg-white/90 backdrop-blur-md'>

      <div className='flex justify-between items-center'>

        {/* Logo */}
        <Link to="/" className='flex items-center'>
          <h1 className='font-[aurora] font-bold text-2xl capitalize'>
            culinary.
          </h1>
          <h2 className='font-[baltime] text-amber-800 text-xl'>
            Hub
          </h2>
        </Link>

        {/* Desktop Navigation */}
        <div className='hidden md:flex items-center gap-6 lg:gap-10 font-[garet] capitalize'>

          <Link to="/" className='hover:text-amber-700 transition-colors'>
            Home
          </Link>

          <Link to="/recipes" className='hover:text-amber-700 transition-colors'>
            Recipes
          </Link>

          <Link to="/about" className='hover:text-amber-700 transition-colors'>
            About
          </Link>

          <Link to="/favorites" onClick={() => setMenuOpen(false)}>
            Favs
          </Link>

          {/* Search */}
          <Link to='/recipes' className='flex items-center gap-3 bg-[#eddfca] py-2 px-4 rounded-full'>
            <CiSearch className='text-xl' />
            <input
            onChange={changeHandler}
              type="text"
              placeholder="What's in your mind?"
              className='outline-none bg-transparent w-40 lg:w-48'
            />
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className='md:hidden text-2xl'
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className='md:hidden flex flex-col gap-5 mt-5 pb-4 font-[garet] capitalize'>

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/recipes" onClick={() => setMenuOpen(false)}>
            Recipes
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link to="/favorites" onClick={() => setMenuOpen(false)}>
            Favs
          </Link>

          <Link to='/recipes' className='flex items-center gap-3 bg-[#eddfca] py-2 px-4 rounded-full'>
            <CiSearch className='text-xl' />
            <input
            onChange={changeHandler}
              type="text"
              placeholder="What's in your mind?"
              className='outline-none bg-transparent w-full'
            />
          </Link>

        </div>
      )}

    </nav>
  )
}

export default Navbar