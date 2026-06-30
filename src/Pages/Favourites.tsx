import { useEffect, useState } from "react";
import type { Recipe } from "../types/Recipe";
import RecipeCard from "../Components/RecipeCard";

const Favorites = () => {
  const [favorites, setFavorites] = useState<Recipe[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const data: Recipe[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    setFavorites(data);
  };

  return (
    <div className="favorites-page">

      <h1>❤️ My Favorite Recipes</h1>
      <input
type="text"
placeholder="Search Favorite..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="favorite-search"
/>

      <p>Total Favorites: {favorites.length}</p>

      {favorites.length === 0 ? (
        <div className="empty-favorite">
          <h2>No Favorite Recipes</h2>
          <p>Add some recipes to your favorites.</p>
        </div>
      ) : (
        <div className="recipe-container">
  {favorites
    .filter((recipe) =>
      recipe.name.toLowerCase().includes(search.toLowerCase())
    )
    .map((recipe) => (
      <RecipeCard
        key={recipe.id}
        recipe={recipe}
      />
    ))}
</div>
      )}

    </div>
  );
};

export default Favorites;