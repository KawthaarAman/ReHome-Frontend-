import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL
});

async function getAllFurniture(){
    const response = await api.get('/furniture')
    return response.data
}

async function getFurnitureById(furnitureId){
    const response = await api.get(`/furniture/${furnitureId}`)
    return response.data
}

async function createNewFurniture(furnitureBody){
    const response = await api.post('/furniture', furnitureBody)
    return response.data
}

async function updateFurniture(furnitureId, furnitureBody){
    const response = await api.put(`/furniture/${furnitureId}`, furnitureBody)
    return response.data
}

async function deleteFurniture(furnitureId){
    const response = await api.delete(`/furniture/${furnitureId}`)
    return response.data
}

export {
    getAllFurniture,
    getFurnitureById,
    createNewFurniture,
    updateFurniture,
    deleteFurniture
}