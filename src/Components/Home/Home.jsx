import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../category/category'
import Values from '../Values/Values'
import Product from '../Product/Product'


const Home = ({ id }) => {
  return (
    <div id={id}>
      <Navbar />
      <Hero />
      <Category />
      <Values  />
      
    
     
    </div>
  )
}

export default Home