const Hero = () => {

  const scrollToRecipes = () => {
    const section = document.getElementById("recipes");

    section?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero">
      <div className="hero-overlay">
        <h1>🍔 FoodFusion</h1>

        <p>Discover thousands of delicious recipes from around the world.</p>

        <button onClick={scrollToRecipes}>
          Explore Recipes
        </button>
      </div>
    </section>
  );
};

export default Hero;