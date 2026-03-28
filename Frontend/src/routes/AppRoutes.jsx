import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import Navbar from '../components/inAll/Navbar.jsx'
import Projects from '../pages/Projects.jsx'
import Contact from '../pages/Contact.jsx'

const AppRoutes = () => {
  return (
    
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/messages" element={<Contact />} />
    </Routes>  

    </> 
  )
}   
export default AppRoutes