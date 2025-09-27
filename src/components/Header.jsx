import React, { useContext } from 'react'
import Search from './Search'
import { NavLink } from 'react-router-dom'
import {FaBars} from 'react-icons/fa6'
import {MdClose} from 'react-icons/md'
import { GlobalContext } from './Context'

const Header = () => {
const {opened,setOpened}=useContext(GlobalContext)
   
  return (
    <header className='flex z-1 justify-around items-center text-amber-50 bg-green-800 w-full m-0 h-15 text-xl fixed' >
        <h3 className='text-neutral-50 font-bold hover:text-emerald-500'><NavLink to='/'>Recippo</NavLink> </h3>
       <Search/>
         <ul className={`flex gap-5 font-bold max-sm:bg-green-800 max-sm:w-[200px] max-sm:border-2 max-sm:rounded-2xl max-sm:text-center max-sm:space-y-9 max-sm:pt-5 max-sm:border-amber-50 max-sm:absolute max-sm:top-15 max-sm:right-0 max-sm:h-[200px] ${opened?'max-sm:block':'max-sm:hidden'}`}>
        <li className='cursor-pointer hover:text-amber-200'><NavLink to='/'> Home</NavLink></li>
        <li className='cursor-pointer hover:text-amber-200'><NavLink to='/favorite'> Favorite</NavLink></li>
       </ul>
       {!opened?(<FaBars className='cursor-pointer hover:text-amber-200 max-sm:block hidden' onClick={()=>setOpened(true)}/>):(<MdClose className='cursor-pointer hover:text-amber-200 hidden max-sm:block' onClick={()=>setOpened(false)}/>)}
    </header>
  )
}

export default Header