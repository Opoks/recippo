import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { GlobalContext } from '../components/Context'

const RecipeDes = () => {
    const{recipeList,setRecipeList,setFavoriteList,favoriteList,setOpened}=useContext(GlobalContext)
    const {id}=useParams()
    console.log(id)
    useEffect(()=>{
     async function fetchRecipe(){
        try {
            const res= await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${id}`)
            const dat= await res.json()
            console.log(dat.data.recipe)
            if(dat&&dat.data&&dat.data.recipe){
                setRecipeList(dat.data.recipe)
            }
        } catch (error) {
            console.log(error)
        }}
        fetchRecipe()
    },[])

    function handleFav(ende) {
        const cpyFavoriteList=[...favoriteList]
        const index=cpyFavoriteList.findIndex(item=>item.id===ende.id )
        if(index === -1) {
            cpyFavoriteList.push(ende)   
    }else if(index !== -1){
        cpyFavoriteList.splice(index)
    }
  setFavoriteList(cpyFavoriteList)
}
console.log(favoriteList)
  return (
    <div onClick={()=>setOpened(false)} className=' h-[600px] justify-center flex gap-10 pt-25 px-10 max-sm:flex-col max-sm:items-center max-lg:flex-row max-md:flex-row'>
        <div className=' w-160 h-120 rounded-3xl overflow-hidden max-sm:w-80 max-sm:h-60'>
        <img src={recipeList.image_url} alt={recipeList.title} className=' hover:scale-120  w-full h-full object-fit transition duration-700 ' />
        </div>
        <div className=' bg-green-800 text-amber-50 p-5 text-xl rounded-3xl w-160 max-sm:w-90'>
       <span className='text-amber-200 font-semibold'>{recipeList.publisher}</span>
       <h3 className='text-amber-50 m-2 tracking-tight text-lg font-semibold '>{recipeList.title}</h3>
       <button className='bg-neutral-950 cursor-pointer mb-5 text-amber-50 font-semibold truncate tracking-wide  px-2 rounded-md'  onClick={()=>handleFav(recipeList)}>{favoriteList.findIndex(item=>item.id===recipeList.id)!==-1?'Remove From Fav':'Add To Fav'}</button>
       <h2 className=' font-semibold'>Ingredients</h2>
       { recipeList && recipeList.ingredients?(recipeList.ingredients.map((list,ind)=><h5 key={ind}>{list.quantity} {list.unit} {list.unit?'of':''} {list.description}</h5>)):''}
        </div>
    </div>
  )
}

export default RecipeDes