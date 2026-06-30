import React from 'react'
import './App.css'
import MovieCard from './components/Moviecard'
import Home from './pages/Home'
import {Routes,Route} from "react-router-dom"
import Navbar from './components/Navbar'

function App() {
  return (
    <>
    <Navbar/>
      <Routes>
      <Route path="/" element={<Home/>} ></Route>
      <Route path="/favourites" element={<Home/>} ></Route>

    </Routes>
    </>
  
  )
}

export default App
