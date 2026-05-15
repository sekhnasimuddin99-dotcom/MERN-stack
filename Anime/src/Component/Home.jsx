import React from 'react'
import nasimmImg from '../nasimm.jpeg'

const Home = () => {
  return (
    <section className="hero">
        <div className="imagecard">
          <img src={nasimmImg} alt="animeimage" />
        </div>
        <div className="info">
          <button className="button">WATCH ANIME</button>
          <p className="p">Just watch any kind of anime in any language for free.</p>
        </div>
    </section>
  )
}

export default Home