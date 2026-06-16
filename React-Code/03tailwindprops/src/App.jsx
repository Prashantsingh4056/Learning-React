import { useState } from 'react'
import './App.css'
import Card from './components/card'

function App() {
  
  let myObj = {

    name: "Prashant",
    age: 21,
    address: {
      city: "kanpur",
      state: "Karnataka",
      country: "india"
    }
  }

  let newArr = [1,2,3,4,5,6,7,8,9,10]

  return (
    <>
      <h1 className='text-3xl bg-blue-700 rounded-full'>Vite with Tailwind</h1>
      <Card  username="prashant" myArr= {newArr}/>
      <Card username="hitesh"  post="engineer"/>
    </>
  )
}

export default App
