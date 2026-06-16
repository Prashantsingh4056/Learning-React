import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [bgColor , setBgColor] = useState("olive")

  function changeColor(color){
    setBgColor(color);
  }

  return (
    <div className='w-full h-screen duration-200' style={{backgroundColor: bgColor}}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
          <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
              <button className='outline-none rounded-full text-red-500 shadow-lg text-black px-2 py-1' onClick={() => setBgColor("red")}>Red</button>
              <button className='outline-none rounded-full text-green-500 shadow-lg px-2 py-1' onClick={() => setBgColor("green")}>Green</button>
              <button className='outline-none rounded-full text-blue-500 shadow-lg px-2 py-1' onClick={() => changeColor("blue")}>Blue</button>
              <button className='outline-none rounded-full text-violet-500 shadow-lg px-2 py-1' onClick={() => changeColor("violet")}>Violet</button>
              <button className='outline-none rounded-full text-brown-500 shadow-lg px-2 py-1' onClick={() => changeColor("brown")}>Brown</button>
              <button className='outline-none rounded-full text-pink-500 shadow-lg px-2 py-1' onClick={() => changeColor("pink")}>Pink</button>
              <button className='outline-none rounded-full text-orange-500 shadow-lg px-2 py-1' onClick={() => changeColor("orange")}>Orange</button>
              <button className='outline-none rounded-full text-yellow-500 shadow-lg px-2 py-1' onClick={() => changeColor("yellow")}>Yellow</button>
              <button className='outline-none rounded-full text-black shadow-lg px-2 py-1' onClick={() => changeColor("black")}>Black</button>
              <button className='outline-none rounded-full text-white shadow-lg px-2 py-1' onClick={() => changeColor("white")}>white</button>
              <button className='outline-none rounded-full text-cyan-500 shadow-lg px-2 py-1' onClick={() => changeColor("cyan")}>Cyan</button>
              <button className='outline-none rounded-full text-amber-500 shadow-lg px-2 py-1' onClick={() => changeColor("amber")}>Amber</button>
          </div>
        </div>
    </div>
  )
}

export default App
