import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from"../Services/Api";
import Loader from "../Components/Loader";
import type { Recipe } from "../types/Recipe";

const Details = () => {
  const { id } = useParams();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRecipe();
  }, []);

  const getRecipe = async () => {
    try {
      const res = await api.get(`/recipes/${id}`);
      setRecipe(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (!recipe) return <h2>Recipe Not Found</h2>;

  return (
    <div className="details-container">

      <img
        src={recipe.image}
        alt={recipe.name}
        className="details-img"
      />

      <div className="details-content">

        <h1>{recipe.name}</h1>

        <p className="rating">
          ⭐ {recipe.rating}
        </p>

        <span className="badge">
          {recipe.cuisine}
        </span>

        <h3>Preparation Time</h3>

        <p>{recipe.prepTimeMinutes} Minutes</p>

        <h3>Cooking Time</h3>

        <p>{recipe.cookTimeMinutes} Minutes</p>

        <h3>Calories</h3>

        <p>{recipe.caloriesPerServing} kcal</p>

        <h3>Ingredients</h3>

        <ul>
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3>Instructions</h3>

        <ol>
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>

      </div>

    </div>
  );
};

export default Details;