import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});

async function getAllFurniture() {
  const response = await api.get("/api/furniture");
  return response.data;
}

async function getFurnitureById(furnitureId) {
  const response = await api.get(`/api/furniture/${furnitureId}`);
  return response.data;
}

async function createNewFurniture(furnitureData) {
  const response = await api.post(
    "/api/furniture",
    furnitureData
  );

  return response.data;
}

async function updateFurniture(furnitureId, furnitureData) {
  const response = await api.put(
    `/api/furniture/${furnitureId}`,
    furnitureData
  );

  return response.data;
}

async function deleteFurniture(furnitureId) {
  const response = await api.delete(
    `/api/furniture/${furnitureId}`
  );

  return response.data;
}

export {
  getAllFurniture,
  getFurnitureById,
  createNewFurniture,
  updateFurniture,
  deleteFurniture,
};