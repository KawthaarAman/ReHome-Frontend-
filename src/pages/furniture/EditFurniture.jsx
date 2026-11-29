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
            <h1>Edit Furniture</h1>
        </div>
    );
};

export default EditFurniture;