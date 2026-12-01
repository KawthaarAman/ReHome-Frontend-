


import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllFurniture } from "../../services/furniture";
import ExchangeRequestForm from "../exchange/ExchangeRequestForm"
import {
    getFavorites,
    addFavorite,
    deleteFavorite
} from "../../services/favorites";
import { useAuth } from "../../context/AuthContext";

function AllFurniture() {
    const { user } = useAuth();

    const [furniture, setFurniture] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [favoriteLoading, setFavoriteLoading] = useState(null);

    async function fetchData() {
        try {
            const allFurniture = await getAllFurniture();
            setFurniture(allFurniture);

            if (user) {
                const myFavorites = await getFavorites();
                setFavorites(myFavorites);
            } else {
                setFavorites([]);
            }
        } catch (error) {
            console.log("Error loading furniture:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [user]);

    async function handleFavorite(furnitureId) {
        if (!user) {
            alert("Please login to add favorites.");
            return;
        }

        try {
            setFavoriteLoading(furnitureId);

            const existingFavorite = favorites.find(
                (favorite) =>
                    String(
                        favorite.furniture?._id || favorite.furniture
                    ) === String(furnitureId)
            );

            if (existingFavorite) {
                await deleteFavorite(existingFavorite._id);

                setFavorites((prevFavorites) =>
                    prevFavorites.filter(
                        (favorite) => favorite._id !== existingFavorite._id
                    )
                );
            } else {
                const newFavorite = await addFavorite(furnitureId);

                setFavorites((prevFavorites) => [
                    ...prevFavorites,
                    {
                        ...newFavorite,
                        furniture: furniture.find(
                            (item) => String(item._id) === String(furnitureId)
                        )
                    }
                ]);
            }
        } catch (error) {
            console.log(
                "Favorite error:",
                error.response?.data || error.message
            );

            alert(error.response?.data?.message || "Something went wrong.");
        } finally {
            setFavoriteLoading(null);
        }
    }

    if (loading) {
        return <p>Loading furniture...</p>;
    }

    return (
        <div>
            <h1>All Furniture</h1>

            <Link to="/favorites">❤️ My Favorites</Link>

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
                    {furniture.map((furnitureItem) => {
                        const isFavorite = favorites.some(
                            (favorite) =>
                                String(
                                    favorite.furniture?._id ||
                                    favorite.furniture
                                ) === String(furnitureItem._id)
                        );

                        const location = furnitureItem.location;

                        return (
                            <li key={furnitureItem._id}>
                                <h2>{furnitureItem.title}</h2>

                                <p>{furnitureItem.description}</p>
                                <p>Price: {furnitureItem.price}</p>
                                <p>Category: {furnitureItem.category}</p>
                                <p>Condition: {furnitureItem.condition}</p>
                                <p>Status: {furnitureItem.status}</p>

                                <p>
                                    📍 Location:{" "}
                                    {location?.lat != null &&
                                    location?.lng != null ? (
                                        <a
                                            href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View on Google Maps
                                        </a>
                                    ) : (
                                        "Location not available"
                                    )}
                                </p>

                                <p>
                                    Posted by:{" "}
                                    {furnitureItem.owner?.username ||
                                        furnitureItem.owner?.name ||
                                        "N/A"}
                                </p>

                                <img
                                    src={furnitureItem.imageUrl}
                                    alt={furnitureItem.title}
                                    width="200"
                                />


                                <button
                                    onClick={() =>
                                        handleFavorite(furnitureItem._id)
                                    }
                                    disabled={
                                        favoriteLoading === furnitureItem._id
                                    }
                                >
                                    {favoriteLoading === furnitureItem._id
                                        ? "Please wait..."
                                        : isFavorite
                                        ? "❤️ Remove Favorite"
                                        : "♡ Add to Favorites"}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export default AllFurniture;
