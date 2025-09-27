import React, { useContext } from 'react'
import { GlobalContext } from '../components/Context'
import FoodCard from '../components/FoodCard'

const Home = () => {
    const{food,load,errr,setOpened}=useContext(GlobalContext)
  return (
    <div onClick={()=>setOpened(false)} className=' h-[600px]'>
        <div className='flex flex-wrap justify-center pt-30 gap-2 px-7 py-7 gap-y-4'>
         
            {food.length >0?(food.map((food)=><FoodCard key={food.id} food={food}/>)):(<h3 className=' text-lg font-bold '>nothing to show here.</h3>)}
            {load?(  <h3 className='text-blue-950 bg-green-300 font-bold p-1 rounded-md'>Loading Recipe items.Please wait....</h3>):''}
            {errr!=''?( <h3 className='text-red-800 bg-red-400 font-bold p-1 rounded-md'>Error message: {errr}</h3>):''}
        </div>
    </div>
  )
}

export default Home