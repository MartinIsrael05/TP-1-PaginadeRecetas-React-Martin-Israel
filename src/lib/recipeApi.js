import axios from 'axios';


const API_BASE = 'https://dummyjson.com';

export const getRecipes = async () => {
  const response = await axios.get(`${API_BASE}/recipes?limit=0`);
  return response.data.recipes;
};

export const getRecipeById = async (id) => {
  const response = await axios.get(`${API_BASE}/recipes/${id}`);
  return response.data;
};