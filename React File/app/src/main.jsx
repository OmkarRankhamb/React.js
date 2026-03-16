import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Components/Home.jsx'
import Carrer from './Components/Career.jsx'
import About from './Components/About.jsx'
import Contact from './Components/Contact.jsx'

import { createBrowserRouter,createRoutesFromElements,RouterProvider,Route,Router } from 'react-router-dom'

const Disha =createBrowserRouter(createRoutesFromElements(
  <Route element ={<App></App>} path=" /">
     <Route element={<Home></Home>}index></Route>
    <Route element ={<About></About>}path="/About"></Route>
    <Route element={<Carrer></Carrer>}path="/Career"></Route>
    <Route element={<Contact></Contact>}path="/Contact"></Route>


  </Route>
))
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={Disha}></RouterProvider>
  </StrictMode>,
)
