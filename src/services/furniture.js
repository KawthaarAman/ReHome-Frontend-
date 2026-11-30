

import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});

// Get all furniture
async function getAllFurniture() {
    const response = await api.get("/api/furniture");
    return response.data;
}

// Get furniture by ID
async function getFurnitureById(furnitureId) {
    const response = await api.get(`/api/furniture/${furnitureId}`);
    return response.data;
}

// Create new furniture
async function createNewFurniture(furnitureData) {
    const token = localStorage.getItem("token");

    const response = await api.post(
        "/api/furniture",
        furnitureData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
}

// Update furniture
async function updateFurniture(furnitureId, furnitureData) {
    const token = localStorage.getItem("token");

    const response = await api.put(
        `/api/furniture/${furnitureId}`,
        furnitureData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
}

// Delete furniture
async function deleteFurniture(furnitureId) {
    const token = localStorage.getItem("token");

    const response = await api.delete(
        `/api/furniture/${furnitureId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
}

export {
    getAllFurniture,
    getFurnitureById,
    createNewFurniture,
    updateFurniture,
    deleteFurniture
};
