import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Route , createBrowserRouter , createRoutesFromElements} from "react-router-dom"
import Layout from './Layout.jsx'
import { RouterProvider } from 'react-router-dom'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import User from './Components/User/User.jsx'
import Github, { githubInfoLoader } from './Components/Github/Github.jsx'


const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Layout/>}>

        <Route path='' element={<Home/>}/>

        <Route path='about' element={<About/>}/>

        <Route path='user/' element={<User/>}>
          <Route path=':userid' element={<User/>}/>
        </Route>

        <Route 
        loader={githubInfoLoader}
        path='github' 
        element={<Github/>}/>

        {/* if Nothing found */}
        <Route path='*' element={<div>Not Found</div>}/>   


        {/* SandWitching */  }
        {/* <Route path='about/' element={<About/>} >
          <Route path='company' element={<About/>}/>
        </Route> */}

      </Route>
    )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
