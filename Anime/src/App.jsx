import {BrowserRouter,Routes,Route} from 'react-router-dom'
import React from 'react'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import Footer from './Component/Footer'
import About from './Component/About'
import Browse from './Component/Browse'
import Contact from './Component/Contact'
import Content from './Component/Content'
import Shonen from './Component/Shonen'
import Seinen from './Component/Seinen'
import Romance from './Component/Romance'
import Sci from './Component/Sci'
import Slice from './Component/Slice'
import Sports from './Component/Sports'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/content" element={<Content />} />
        <Route path="/shonen" element={<Shonen />} />
        <Route path="/seinen" element={<Seinen />} />
        <Route path="/romance" element={<Romance />} />
        <Route path="/sci" element={<Sci />} />
        <Route path="/slice" element={<Slice />} />
        <Route path="/sports" element={<Sports />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App