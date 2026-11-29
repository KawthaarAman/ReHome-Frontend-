
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllFurniture } from "../../services/furniture";

function AllFurniture() {
    const [furniture, setFurniture] = useState([]);

    async function handlechange() {
        try {
            const allFurniture = await getAllFurniture();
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
                {furniture.map((furnitureItem) => (
                    <li key={furnitureItem._id}>
                        <h2>{furnitureItem.title}</h2>

                        <p>{furnitureItem.description}</p>
                        <p>Price: {furnitureItem.price}</p>
                        <p>Category: {furnitureItem.category}</p>
                        <p>Condition: {furnitureItem.condition}</p>
                        <p>Status: {furnitureItem.status}</p>

                        <img
                            src={furnitureItem.imageUrl}
                            alt={furnitureItem.title}
                            width="200"
                        />

                        <br />

                        <Link to={`/furniture/${furnitureItem._id}`}>
                            View Details
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AllFurniture;
