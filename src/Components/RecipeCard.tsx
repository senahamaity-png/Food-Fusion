import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import type { Recipe } from "../types/Recipe";

interface Props {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: Props) => {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const favorites: Recipe[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const exists = favorites.find((item) => item.id === recipe.id);

    if (exists) {
      setFavorite(true);
    }
  }, [recipe.id]);

  const addFavorite = () => {
    let favorites: Recipe[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    if (!favorite) {
      favorites.push(recipe);

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      );

      setFavorite(true);

      toast.success("Added to Favorites ❤️");
    } else {
      favorites = favorites.filter(
        (item) => item.id !== recipe.id
      );

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      );

      setFavorite(false);

      toast.success("Removed from Favorites 💔");
    }
  };

  return (
    <div className="card">

      <img
        src={recipe.image}
        alt={recipe.name}
      />

      <div className="card-body">

        <h2>{recipe.name}</h2>

        <span className="badge">
          {recipe.cuisine}
        </span>

        <p className="rating">
          ⭐ {recipe.rating}
        </p>

        <div className="btn-group">

          <button
            className="fav-btn"
            onClick={addFavorite}
          >
            {favorite ? "❤️ Remove" : "🤍 Favorite"}
          </button>

          <Link to={`/details/${recipe.id}`}>
            <button className="details-btn">
              View Details
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
};

export default RecipeCard;