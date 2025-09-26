import { useState } from 'react'
import './Card.css'

function HouseCard(props) {

  return (
  
    <div className='houseCard'>
      <h1>{props.title}</h1>
      <img style={{ width: '400px', height: 'auto' }} src={props.src} alt="House image"/>
      <p>{props.description}</p>
    </div>
  
  )
}

export default HouseCard
