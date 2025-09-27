import React from 'react'
import { NavLink } from 'react-router-dom'

const FoodCard = ({food}) => {
  return (
    <div className=' w-80 relative flex flex-col justify-start text-center items-center font-bold  bg-green-800 rounded-lg overflow-hidden'>
      <div className=' w-70 h-40 rounded-lg overflow-hidden mt-4'>
       <img className='w-full h-full object-center' src={food.image_url} alt={food.title}/>
       </div>
       <h4 className='text-amber-300'>{food.publisher}</h4>
       <h3 className='text-amber-50 m-2 mb-10 tracking-tight '>{food.title}</h3>
      <button className='bg-amber-200 truncate tracking-wide absolute bottom-1.5  justify-center px-2 rounded-md'><NavLink to={`/recipe-item/${food.id}`} >View Recipe </NavLink></button>
    </div>
  )
}

export default FoodCard