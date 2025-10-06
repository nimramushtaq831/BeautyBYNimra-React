import React from 'react'
import "./App.css"
import Navbar from './Navbar'
import Header from './Header'
import Footer from './Footer'
import Cards from './Cards'
// Import all images
import skincareImg from "./assets/skincare.jpg";
import makeupImg from "./assets/makeup.jpg";
import haircareImg from "./assets/haircare.jpg";
import fragranceImg from "./assets/fragrancee.jpg";
import toolsImg from "./assets/beauty tools.jpg";





function App() {
  return (
    <div >
      <Navbar/>
      <Header/>
      <Cards heading="Skin Care" description="Experience the art of skincare with our premium collection that rejuvenates and restores your skin’s natural glow."  image={skincareImg}/>

      <Cards heading="Makeup"  description="Express your unique style with our vibrant makeup essentials that bring out your inner confidence."  image={makeupImg}/>

      <Cards heading="Hair Care" description="Nourish and strengthen your hair with formulas that add shine, softness, and life to every strand."   image={haircareImg}/>

      <Cards heading="Fragrance" description="Discover scents that define your personality — from sweet florals to deep, lasting musks." image={fragranceImg}/>

      <Cards heading="Beauty Tools" description="Perfect your routine with high-quality tools designed for effortless application and care."  image={toolsImg}/>
     
    
      <Footer/>
    </div>
  )
}

export default App



 