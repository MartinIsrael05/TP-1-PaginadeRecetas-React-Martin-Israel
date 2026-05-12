export default function RecipeDetail({ recipe }) {
  return (
    <div className="recipe-page">
      <div className="container">
        <section className="recipe-detail">
          <div className="recipe-main">
            <div className="recipe-image">
              <img src={recipe.image} alt={recipe.name} />
            </div>

            <div className="recipe-info">
              <h1>{recipe.name}</h1>

              <ul className="info-list">
                <li><strong>Prep time:</strong> {recipe.prepTimeMinutes} min</li>
                <li><strong>Cook time:</strong> {recipe.cookTimeMinutes} min</li>
                <li><strong>Servings:</strong> {recipe.servings}</li>
                <li><strong>Difficulty:</strong> {recipe.difficulty}</li>
                <li><strong>Cuisine:</strong> {recipe.cuisine}</li>
                <li><strong>Calories:</strong> {recipe.caloriesPerServing}</li>
                <li><strong>Rating:</strong> {recipe.rating}</li>
              </ul>
            </div>
          </div>

          <div className="recipe-columns">
            <section className="recipe-box">
              <h2>Ingredients</h2>
              <ul className="ingredients-list">
                {recipe.ingredients.map((ing, index) => ( 
                  <li key={index}>{ing}</li>
                ))}
              </ul>
            </section>

            <section className="recipe-box">
              <h2>Instructions</h2>
              <ul className="instructions-list">
                {recipe.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}