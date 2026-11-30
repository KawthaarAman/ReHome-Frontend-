
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllFurniture } from "../../services/furniture";
import { useAuth } from "../../context/AuthContext";

function MyFurniture() {
    const { user } = useAuth();
    const [furniture, setFurniture] = useState([]);

    async function handleChange() {
        try {
            const allFurniture = await getAllFurniture();

            console.log("All Furniture:", allFurniture);

            // Show only furniture owned by the logged-in user
            const myFurniture = allFurniture.filter((item) => {
                const ownerId = item.owner?._id || item.owner;

                return user && String(ownerId) === String(user._id);
            });

            setFurniture(myFurniture);
        } catch (error) {
            console.log("Error loading furniture:", error);
        }
    }

    useEffect(() => {
        if (user) {
            handleChange();
        }
    }, [user]);

    return (
        <div>
            <h1>My Furniture</h1>

            <button onClick={handleChange}>Refresh</button>

            {furniture.length === 0 ? (
                <p>You haven't posted any furniture yet.</p>
            ) : (
                <ul>
                    {furniture.map((furnitureItem) => (
                        <li key={furnitureItem._id}>
                            <h2>{furnitureItem.title}</h2>

                            <p>{furnitureItem.description}</p>
                            <p>Price: {furnitureItem.price}</p>
                            <p>Category: {furnitureItem.category}</p>
                            <p>Condition: {furnitureItem.condition}</p>
                            <p>Status: {furnitureItem.status}</p>

                            <p>
                                Location:{" "}
                                {furnitureItem.location?.lat},{" "}
                                {furnitureItem.location?.lng}
                            </p>

                            <img
                                src={furnitureItem.imageUrl}
                                alt={furnitureItem.title}
                                width="200"
                            />

                            <br />

                            <Link to={`/furniture/${furnitureItem._id}`}>
                                View Details
                            </Link>

                            {" | "}

                            <Link to={`/furniture/${furnitureItem._id}/edit`}>
                                Edit
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default MyFurniture;
