// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import Header from "./components/header/header"
import ProductSection from "./components/products/product"
// import './App.css'

function App() {
  return (
 <>
   <Header/>
   <ProductSection/>
     <div className="about-section" id="about">
        <p className="about">At <strong>Bahar</strong>, coffee isn't just a beverage — it's an experience.
        Founded with passion and brewed with purpose, we're here to bring people together over rich aromas and unforgettable flavors. From hand-selected beans to barista-crafted blends, every cup we serve is a moment of warmth, comfort, and connection.
        Whether you're fueling a busy morning, catching up with a friend, or finding a quiet moment alone — we've got the perfect brew for you.</p>
     </div>


      <div className="footer">
         <div className="footer-column">
                <h2>Contact Us</h2>
                <ul className="footer-links">
                    <li><i className="fas fa-map-marker-alt"></i>Mukhaberat Street</li>
                     <li><i className="fa fa-phone"></i>(93)797403646</li>
                     <li><i className="fa fa-clock"></i>Mon-sat: 7am - 8pm</li>
                </ul>
            </div>
             <div className="social-links">
                    
                     <a href="https://mailto:rostamibahara0@gmail.com" target="_blank"><i className="fa-solid fa-envelope"></i></a>
                     <a href="https://twitter.com/BaharahRostami" target="_blank">  <i className="fa-brands fa-x-twitter"></i></a>
                     <a href="https://instagram.com/baharrustami" target="_blank"><i className="fa-brands fa-instagram"></i></a>
                     <a href="https://github.com/Baharah-Rostami" target="_blank"> <i className="fa-brands fa-github"></i></a>
                </div>
      </div>
      </>

  )

}
export default App
