import { useState } from "react";
import SearchBar from "./components/SearchBar";
import FoodList from "./components/FoodList";

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);

    try {
      const url =
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.meals) {
        setResults(data.meals);
      } else {
        setResults([]);
      }

    } catch (error) {
      console.error("Something went wrong:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>🍎 FoodFacts Nutrition Finder</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>🔄 Loading food data...</p>}

      {!loading && results.length === 0 && (
        <p>Search for a food above to see its nutrition info.</p>
      )}

      <FoodList products={results} />
    </div>
  );
}

export default App;