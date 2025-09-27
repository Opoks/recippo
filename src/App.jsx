
import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { GlobalContext } from './components/Context'

import Home from './pages/Home'
import Favorite from './pages/Favorite'
import RecipeDes from './pages/RecipeDes'

function App() {
  
const[name,setName]=useState('')
const[food,setFood]=useState([])
const[load,setLoad]=useState(false)
const[errr,setError]=useState('')
const[recipeList,setRecipeList]=useState([])
const [favoriteList,setFavoriteList]=useState([])
const[opened,setOpened]=useState(false)


 async function handleSub(e){
    e.preventDefault()
    
      setLoad(true)
      try {
        const response=await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${name}`)
        const data=await response.json()
        console.log(data)

        if(data&&data.data&&data.data.recipes){
          setFood(data.data.recipes)
          setLoad(false)
          setName('')
          
       
        }
      } catch (error) {
        setError(error)
        console.log(error)
      }
    }

  return (
    <>   
    <BrowserRouter>
     <GlobalContext.Provider value={{name,opened,setOpened,favoriteList,setFavoriteList,setName,setRecipeList,recipeList,handleSub,load,errr,food}}>
      <Header />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/favorite' element={<Favorite/>}/>
        <Route path='/recipe-item/:id' element={<RecipeDes/>}/>
      </Routes>
      </GlobalContext.Provider>
    </BrowserRouter>
    </>
  )
}

export default App
