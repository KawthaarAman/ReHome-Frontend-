import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getFurnitureById , updateFurniture , deleteFurniture } from "../../services/furniture";

function EditFurniture() {
    const { id } = useParams();
    const [furniture, setFurniture] = useState(null);

    useEffect(() => {
        async function fetchFurniture() {
            try {
                const data = await getFurnitureById(id);
                setFurniture(data);
            } catch (error) {
                console.log("Error fetching furniture:", error);
            }
        }
        fetchFurniture();
    }, [id]);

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
                        <option value="New">New</option>
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                        <option value="Poor">Poor</option>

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
    <input
        type="text"
        name="imageUrl"
        value={formData.imageUrl}
        onChange={handleChange}
    />
</div>
<div>
    <label>Owner</label>
    <input
        type="text"
        name="owner"
        value={formData.owner}
        onChange={handleChange}
    />
</div>
                <button type="submit">Edit Furniture</button>
            </form>
        </div>
    );
}


export default EditFurniture;