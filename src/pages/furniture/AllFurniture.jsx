
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllFurniture } from "../../services/furniture";
import { useAuth } from "../../context/AuthContext";

function AllFurniture() {
    const { user } = useAuth();
    const [furniture, setFurniture] = useState([]);

    async function handlechange() {
        try {
            const allFurniture = await getAllFurniture();

            console.log("All Furniture:", allFurniture);

            setFurniture(allFurniture);
        } catch (error) {
            console.log("Error loading furniture:", error);
        }
    }

    useEffect(() => {
        handlechange();
    }, []);

    return (
        <div>
            <h1>All Furniture</h1>

            <button onClick={handlechange}>Refresh</button>

            <ul>
                {furniture.map((furnitureItem) => {
                    const ownerId =
                        furnitureItem.owner?._id || furnitureItem.owner;

                    const isOwner =
                        user && ownerId &&
                        String(user._id) === String(ownerId);

                    return (
                        <li key={furnitureItem._id}>
                            <h2>{furnitureItem.title}</h2>

                            <p>{furnitureItem.description}</p>
                            <p>Price: {furnitureItem.price}</p>
                            <p>Category: {furnitureItem.category}</p>
                            <p>Condition: {furnitureItem.condition}</p>
                            <p>Status: {furnitureItem.status}</p>

                            <p>
                                Location: {furnitureItem.location?.address || "N/A"}
                            </p>

                            <p>
                                Posted by: {
                                    furnitureItem.owner?.username ||
                                    furnitureItem.owner?.name ||
                                    "N/A"
                                }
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

                            {isOwner && (
                                <>
                                    <span> (You own this) </span>

                                    <Link to={`/furniture/${furnitureItem._id}/edit
                                    `}>
                                        Edit
                                    </Link>
                                </>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default AllFurniture;
