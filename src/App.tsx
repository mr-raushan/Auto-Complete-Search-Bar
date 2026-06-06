/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [showDropDown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  console.log("query", query);
  console.log("recipes", recipes);

  const fetchRecipes = async (query: string) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://dummyjson.com/recipes/search?q=${query}`,
      );
      const data = await res.json();
      setRecipes(data.recipes || []);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    if (e.target.value.trim()) {
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
      setRecipes([]);
    }
  };

  const handleSelect = (recipeName: string) => {
    setQuery(recipeName);
    setShowDropdown(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (searchQuery.trim()) {
      fetchRecipes(searchQuery);
    }
  }, [searchQuery]);

  return (
    <>
      <p>Auto Comlete Search Bar</p>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search..."
          className="search-input"
          value={query}
          onChange={handleChange}
        />

        {showDropDown && (
          <div className="dropdown">
            {loading ? (
              <div>Loading...</div>
            ) : recipes.length > 0 ? (
              <ul>
                {recipes.map((recipe) => (
                  <li key={recipe.id} onClick={() => handleSelect(recipe.name)}>
                    {recipe.name}
                  </li>
                ))}
              </ul>
            ) : (
              <div>No recipes found</div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
