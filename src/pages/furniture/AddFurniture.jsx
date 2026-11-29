import React from "react";
import LocationPicker from "../../components/LocationPicker";
import { createNewFurniture } from "../../api/furniture";
import { useNavigate } from "react-router"; 
import { useState } from "react";

function AddFurniture() {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    title: "",
    description: "",
    price: "",
    image: "",
    condition: "",
    location: "",
    category: "",
    status: ""
  });



   function handleChange(event){
        setFormData({...formData, [event.target.name]:event.target.value})
    }
    async function handleSubmit(event){
        event.preventDefault()
        console.log('Form Submitted')
        
        const createdFurniture = await createNewFurniture(formData)

        navigate('/furniture')
  }
  



    return (
        <div>
            <h1>Add Furniture</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input type="text" value={formData.title} name="title" onChange={handleChange} />
                </div>
                <div>
                    <label>Description</label>
                    <textarea value={formData.description} name="description" onChange={handleChange} />
                </div>
                <div>
                    <label>Price</label>
                    <input type="number" value={formData.price} name="price" onChange={handleChange} />
                </div>
                <div>
                    <label>Condition</label>
                    <select value={formData.condition} name="condition" onChange={handleChange}>
                        <option value="">Select condition</option>
                        <option value="new">New</option>
                        <option value="used">like new</option>
                        <option value="used-good">Used - Good</option>
                        <option value="used-fair">Used - Fair</option>
                        <option value="used-poor">Used - Poor</option>
                        <option value="refurbished">Refurbished</option>

                    </select>
                
                    
                </div>
                <div>
                    <label>Category</label>
                    <select value={formData.category} name="category" onChange={handleChange}>
                        <option value="">Select category</option>
                        <option value="Living room">Living room</option>
                        <option value="Bedroom">Bedroom</option>
                        <option value="Bathroom">Bathroom</option>
                        <option value="Kitchen">Kitchen</option>
                        <option value="Home office">Home office</option>
                        <option value="Outdoor">Outdoor</option>
                        <option value="Dining room">Dining room</option>
                        <option value="Lighting">Lighting</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div>
                    <label>Status</label>
                    <select value={formData.status} name="status" onChange={handleChange}>
                        <option value="">Select status</option>
                        <option value="Available">Available</option>
                        <option value="Sold">Sold</option>
                    </select>
                </div>
                <div>
                    <label>Location</label>
                    <LocationPicker location={formData.location} setLocation={(location) => setFormData({...formData, location})} />
                </div>
                <div>
                    <label>Image URL</label>
                    <input type="text" value={formData.image} name="image" onChange={handleChange} />
                </div>
                <button type="submit">Add Furniture</button>
            </form>
        </div>
    );
}

export default AddFurniture;