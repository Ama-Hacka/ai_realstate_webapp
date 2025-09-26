import { useState } from 'react'
import React from 'react'
import HouseList from './HouseList.jsx'

function App() {
    const sampleHouseList = [
    {
        src: "/houseimages/House1.jpg",
        title: "Modern Family Home",
        description: "A beautiful modern family home with spacious rooms and a large garden."
    },
    {
        src: "/houseimages/House2.jpg",
        title: "Vintage Home",
        description: "A beautiful Vintage home with spacious rooms and a cool basement."
    }, 
  ]
    const [houseList, setHouseList] = useState([...sampleHouseList])  
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [src, setSrc] = useState('')
    function addHouse() { 
        const newHouse = {title, description, src}
        setHouseList([newHouse, ...houseList])
        setTitle('')
        setDescription('')
        setSrc('')

    }
    
    function handleTitleChange(event) {
        setTitle(event.target.value)
    }
    function handleDescriptionChange(event) {
        setDescription(event.target.value)
    }
    function handleSrcChange(event) {
        setSrc(event.target.value)
    }

    
    return (
        <div>
        <h2>Add New Listings here</h2>
        <input type="text" placeholder="House Title" onChange={handleTitleChange} value={title}/>
        <br/>
        <input type="text" placeholder="Image URL" onChange={handleSrcChange} value={src}/>        
         <br/>
         <input type="text" placeholder="House Description" onChange={handleDescriptionChange} value={description}/>
         <button onClick={addHouse} type="submit">Add Listing</button>
         <HouseList list={houseList} />
       </div>
    )        
}
export default App