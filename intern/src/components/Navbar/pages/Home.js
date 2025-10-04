import React from 'react'
import Card from "./Card"; 
import './css/Card.css'
import Carousel from "./Carousel"
import './css/Carousel.css'
 import Form from "./Form"
 import './css/Form.css'
 import ProductDisplay from './Productdisplay';
export default function Home() {
 
 
  return (
    <div>
      <Card/>
      <Carousel/> 
       <Form/> 
       <ProductDisplay/>
    </div>
  )
}
