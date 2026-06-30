import { useEffect, useState } from "react";
import api from "../Services/Api";
import type { Recipe } from "../types/Recipe";
import Hero from "../Components/Hero";
import Search from "../Components/Search";
import CategoryFilter from "../Components/CategoryFilter";
import CuisineFilter from "../Components/CuisineFilter";
import Sort from "../Components/Sort";
import Loader from "../Components/Loader";
import RecipeCard from "../Components/RecipeCard";

const Home = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const recipePerPage = 8;

  const lastIndex = currentPage * recipePerPage;

  const firstIndex = lastIndex - recipePerPage;

  const currentRecipes = recipes.slice(firstIndex, lastIndex);

  useEffect(() => {
    getRecipes();
  }, []);
  const getRecipes = async () => {

try{

const res = await api.get("/recipes");

setRecipes(res.data.recipes);

setAllRecipes(res.data.recipes);

}catch{

setError("Failed to Load Recipes");

}

finally{

setLoading(false);

}

};
const searchRecipe = async(text:string)=>{

if(text===""){

setRecipes(allRecipes);

return;

}

const res = await api.get(`/recipes/search?q=${text}`);

setRecipes(res.data.recipes);

setCurrentPage(1);

}
const filterCategory=(category:string)=>{

if(category==="All"){

setRecipes(allRecipes);

return;

}

const filtered=allRecipes.filter(recipe=>

recipe.mealType.includes(category)

);

setRecipes(filtered);

setCurrentPage(1);

}
const filterCuisine=(cuisine:string)=>{

if(cuisine==="All"){

setRecipes(allRecipes);

return;

}

const filtered=allRecipes.filter(recipe=>

recipe.cuisine===cuisine

);

setRecipes(filtered);

setCurrentPage(1);

}
const sortRecipe=(value:string)=>{

const sorted=[...recipes];

if(value==="name"){

sorted.sort((a,b)=>

a.name.localeCompare(b.name)

);

}

if(value==="rating"){

sorted.sort((a,b)=>

b.rating-a.rating

);

}

setRecipes(sorted);

}
if(loading){

return <Loader/>

}
if(error){

return <h2>{error}</h2>

}
return(

<>

<Hero/>
<div id="recipes">
  <Search onSearch={searchRecipe} />
  <CategoryFilter onCategorySelect={filterCategory} />

  <CuisineFilter onCuisineSelect={filterCuisine} />

  <Sort onSort={sortRecipe} />

  <div className="recipe-container">
    {currentRecipes.map((recipe) => (
      <RecipeCard
        key={recipe.id}
        recipe={recipe}
      />
    ))}
  </div>
</div>
<div className="pagination">
<button

disabled={currentPage===1}

onClick={()=>setCurrentPage(currentPage-1)}

>

Previous

</button>

<span>

Page {currentPage}

</span>

<button

disabled={lastIndex>=recipes.length}

onClick={()=>setCurrentPage(currentPage+1)}

>

Next

</button>

</div>

</>

);

};

export default Home;