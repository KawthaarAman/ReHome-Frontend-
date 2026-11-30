


import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import LocationPicker from "../../components/LocationPicker";
import {
    getFurnitureById,
    updateFurniture,
    deleteFurniture
} from "../../services/furniture";

function FurnitureDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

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

    const [loading, setLoading] = useState(true);

    // Get furniture details
    useEffect(() => {
        async function fetchFurniture() {
            try {
                const data = await getFurnitureById(id);

                setFormData({
                    title: data.title || "",
                    description: data.description || "",
                    price: data.price ?? "",
                    imageUrl: data.imageUrl || "",
                    condition: data.condition || "",
                    location: data.location || null,
                    category: data.category || "",
                    status: data.status || ""
                });

            } catch (error) {
                console.log("Error fetching furniture:", error);
                alert("Failed to load furniture");
            } finally {
                setLoading(false);
            }
        }

        fetchFurniture();
    }, [id]);

    // Handle input changes
    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    // Update furniture
    async function handleSubmit(event) {
        event.preventDefault();

        try {
            const updatedFurniture = await updateFurniture(id, {
                ...formData,
                price: Number(formData.price)
            });

            console.log("Updated Furniture:", updatedFurniture);

            alert("Furniture updated successfully!");

            navigate("/Furniture");

        } catch (error) {
            console.log("Error updating furniture:", error.response?.data || error);
            alert("Failed to update furniture");
        }
    }

    // Delete furniture
    async function handleDelete() {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this furniture?"
        );

        if (!confirmDelete) return;

        try {
            await deleteFurniture(id);

            alert("Furniture deleted successfully!");

            navigate("/Furniture");

        } catch (error) {
            console.log("Error deleting furniture:", error.response?.data || error);
            alert("Failed to delete furniture");
        }
    }

    if (loading) {
        return <p>Loading furniture...</p>;
    }

    return (
        <div>
            <h1>Furniture Details</h1>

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

                <button type="submit">
                    Save Changes
                </button>

                <button
                    type="button"
                    onClick={handleDelete}
                >
                    Delete Furniture
                </button>

            </form>
        </div>
    );
}

export default FurnitureDetails;
    