import RecipeCard from './RecipeCard';

export default function RecipesGrid({ recipes, title }) {
  return (
    <section className="recipes-section">
      <div className="container">
        <h2>{title}</h2>
        <div className="recipes-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </section>
  );
}