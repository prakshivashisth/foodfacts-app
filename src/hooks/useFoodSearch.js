import { useState } from "react";
import axios from "axios";

function useFoodSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchFood = async (query) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );

      const meals = res.data.meals || [];

      const formatted = meals.map(meal => ({
        code: meal.idMeal,
        product_name: meal.strMeal,
        brands: meal.strCategory,
        image_small_url: meal.strMealThumb,
        nutriments: {
          energy_kcal_100g: "N/A",
          fat_100g: "N/A",
          carbohydrates_100g: "N/A",
          proteins_100g: "N/A"
        }
      }));

      setResults(formatted);

    } catch (err) {
      console.log(err);
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, searchFood };
}

export default useFoodSearch;