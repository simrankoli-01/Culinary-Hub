import React from 'react'
import Cheflogo from '../assets/Chef_Logo.png'
import {CiSearch} from 'react-icons/ci'

const Navbar = () => {
  return (
    <div className='min-w-full h-auto bg-red-100 flex justify-between items-center px-10'>
        <img src={Cheflogo} alt="" className='h-20 w-20  object-contain' />
        
        <div className='flex items-center justify-between gap-10'>
            <a href="3">Home</a>
            <a href="3">Recipes</a>
           <div className='flex bg-[#eddfca] item-center justify-center gap-4 py-1'>
            <CiSearch className='mt-1'/>
             <input type="text" placeholder='Whats in your mind?'  className='outline-none'/>
           </div>
        </div>
    </div>
  )
}

export default Navbar