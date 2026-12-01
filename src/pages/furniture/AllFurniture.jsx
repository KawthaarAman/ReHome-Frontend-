

import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllFurniture } from "../../services/furniture";
import ExchangeRequestForm from "../exchange/ExchangeRequestForm"

function AllFurniture() {
    const [furniture, setFurniture] = useState([]);

    async function handleChange() {
        try {
            const allFurniture = await getAllFurniture();
            console.log("All Furniture:", allFurniture);
            setFurniture(allFurniture);
        } catch (error) {
            console.log("Error loading furniture:", error);
        }
    }

    useEffect(() => {
        handleChange();
    }, []);

    return (
        <div>
            <h1>All Furniture</h1>

            <button onClick={handleChange}>Refresh</button>

            {furniture.length === 0 ? (
                <p>No furniture available.</p>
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
                                Location: {furnitureItem.location?.lat},{" "}
                                {furnitureItem.location?.lng}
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

                            <ExchangeRequestForm furniture={furnitureItem} />
                            <br />

                           


                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default AllFurniture;
