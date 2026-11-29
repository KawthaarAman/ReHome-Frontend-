import React from "react";
import LocationPicker from "../../components/LocationPicker";

function AddFurniture() {
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [price, setPrice] = React.useState(""); 
  const [image, setImage] = React.useState(""); 
  const [condition, setCondition] = React.useState(""); 
  const [location, setLocation] = React.useState(""); 
  const [category, setCategory] = React.useState(""); 
  const [status, setStatus] = React.useState(""); 
  async function handleSubmit(e) {
    e.preventDefault();
    // Add furniture submission logic here
  }



    return (
        <div>
            <h1>Add Furniture</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div>
                    <label>Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div>
                    <label>Price</label>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div>
                    <label>Condition</label>
                    <select value={condition} onChange={(e) => setCondition(e.target.value)}>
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
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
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
                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="">Select status</option>
                        <option value="Available">Available</option>
                        <option value="Sold">Sold</option>
                    </select>
                </div>
                <div>
                    <label>Location</label>
                    <LocationPicker location={location} setLocation={setLocation} />
                </div>
                <div>
                    <label>Image URL</label>
                    <input type="text" value={image} onChange={(e) => setImage(e.target.value)} />
                </div>
                <button type="submit">Add Furniture</button>
            </form>
        </div>
    );
}

export default AddFurniture;