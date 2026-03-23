import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contect from './pages/Contect';
import Nav from './components/Nav';
import Footer from './pages/Footer';



const App = () => {
  return (
    <Router>
    <Nav/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/contact' element={<Contect />} />
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App