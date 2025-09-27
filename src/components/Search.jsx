import React, { useContext } from 'react'
import { GlobalContext } from './Context'
const Search = () => {
     const{name,setName,handleSub}=useContext(GlobalContext)

   
  return (
    
        <form onSubmit={handleSub}>
             <input className='bg-amber-50 border-0 rounded-md text-black shadow-[0_0_20px] w-70 max-sm:w-45 px-4 py-1 focus:outline-none shadow-black' type="text" placeholder='Enter food...' value={name} name='search' onChange={(e)=>setName(e.target.value)}/>
        </form>
     
   
  )
}

export default Search