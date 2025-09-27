import React, { useContext } from 'react'
import { GlobalContext } from '../components/Context'
import FoodCard from '../components/FoodCard'

const Favorite = () => {
  const {favoriteList,setOpened}=useContext(GlobalContext)
  return (
    <div onClick={()=>setOpened(false)} className=' h-[600px]'>
      <div className='flex flex-wrap justify-center pt-30 gap-2 px-7 py-7 gap-y-4'>
         
            {favoriteList.length >0?(favoriteList.map((foodii)=><FoodCard key={foodii.id} food={foodii}/>)):(<h3 className=' text-lg font-bold '>nothing to show favorite here.</h3>)}
          
           
        </div>
    </div>
  )
}

export default Favorite