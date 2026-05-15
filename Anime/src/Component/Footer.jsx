import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
    <section className="footer">
        <div className="MENU">
          <h3>Quick links</h3>
          <ul className="link">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/browse">Browse all</Link></li>
          </ul>
        </div>

        <div className="MENU">
          <h3>Genre</h3>
          <ul className="link">
            <li><Link to="/shonen">Shonen</Link></li>
            <li><Link to="/seinen">Seinen</Link></li>
            <li><Link to="/fantasy">Fantasy</Link></li>
            <li><Link to="/romance">Romance</Link></li>
            <li><Link to="/sci">Sci-Fi</Link></li>
            <li><Link to="/slice">Slice of Life</Link></li>
            <li><Link to="/sports">Sports</Link></li>
          </ul>
        </div>

        <div className="MENU">
          <h3>Support</h3>
          <ul className="link">
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/report">Report</Link></li>
          </ul>
        </div>

        <div className="MENU">
          <div className="image">
            <div>Anime</div>
            <div>-Go</div>
          </div>
          <div className="details">
            <p>Discover your next adventure. Your ultimate destination for everything anime.</p>
          </div>
          <div className="hed">
            <h4>Stay Connected</h4>
          </div>
        </div>
      </section>
    </>
  )
}

export default Footer