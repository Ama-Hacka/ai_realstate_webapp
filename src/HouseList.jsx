import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './HouseList.css'
import HouseCard from './HouseCard.jsx'



function HouseList(props) {
   
    return (
        <div className='houseList'>
            {
               props.list.map((house, index) => (
            <HouseCard 
                key={index}
                src={house.src}
                title={house.title}
                description={house.description}
            />
))
            }
        </div>
    )

}
    
    

export default HouseList;