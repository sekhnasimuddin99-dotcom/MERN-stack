import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <header>
        <nav className="navbar">
          <div className="logo">Anime-Go</div>
          <div className="menu">
            <ul className="navlink">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/content">Content</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </nav>
      </header>
  )
}

export default Navbar