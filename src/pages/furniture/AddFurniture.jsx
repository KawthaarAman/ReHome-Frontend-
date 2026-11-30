
import LocationPicker from "../../components/LocationPicker";
import { createNewFurniture } from "../../services/furniture";
import { useNavigate } from "react-router";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

function AddFurniture() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        imageUrl: "",
        condition: "",
        location: null,
        category: "",
        status: ""
    });

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            if (!user) {
                alert("Please sign in first");
                return;
            }

            if (!formData.location) {
                alert("Please select a location");
                return;
            }

            const createdFurniture = await createNewFurniture({
                ...formData,
                price: Number(formData.price)
            });

            console.log("Created Furniture:", createdFurniture);

            alert("Furniture added successfully!");

            navigate("/Furniture");

        } catch (error) {
            console.log("Error:", error.response?.data || error);
            alert("Failed to add furniture");
        }
    }

    return (
        <div>
            <h1>Add Furniture</h1>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Price</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        required
                    />
                </div>

                <div>
                    <label>Condition</label>
                    <select
                        name="condition"
                        value={formData.condition}
                        onChange={handleChange}
                        required
                    >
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
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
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
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select status</option>
                        <option value="Available">Available</option>
                        <option value="Sold">Sold</option>
                    </select>
                </div>

                <div>
                    <label>Location</label>
                    <LocationPicker
                        location={formData.location}
                        setLocation={(location) =>
                            setFormData({
                                ...formData,
                                location
                            })
                        }
                    />
                </div>

                <div>
                    <label>Image URL</label>
                    <input
                        type="url"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>By:</label>
                    <input
                        type="text"
                        value={user?.username || ""}
                        readOnly
                    />
                </div>

                <button type="submit">
                    Add Furniture
                </button>

            </form>
        </div>
    );
}

export default AddFurniture;
