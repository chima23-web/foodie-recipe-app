
const API_KEY = 
import.meta.env.VITE_MEALDB_API_KEY;
const BASE_URL =
 import.meta.env.VITE_MEALDB_BASE_URL;

const API_URL = `${BASE_URL}/${API_KEY}`;

export const getAllMeals = async () => {
    try {
        const response = await fetch(`${API_URL}/search.php?s=`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        return data.meals || [];

    } catch (error) {
        console.error("Error fetching meals:", error);
        console.log("API KEY:", API_KEY);
        console.log("API URL:", API_URL);
        console.log(import.meta.env);
        return [];
    }
};

export const searchMeals = async (mealName) => {
    try {
        const response = await fetch(
            `${API_URL}/search.php?s=${encodeURIComponent(mealName)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        return data.meals || [];

    } catch (error) {
        console.error("Error searching meals:", error);
        return [];
    }
};
