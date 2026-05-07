'use client';
import Link from 'next/link';

export default function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <img src={recipe.image} alt={recipe.name} />
      <div className="recipe-card-content">
        <p className="recipe-type">{recipe.mealType?.[0] || 'Dinner'}</p>
        <h3>{recipe.name}</h3>
        <p className="recipe-meta">
          {recipe.cuisine} | Medium | {recipe.prepTimeMinutes || 20} min | {recipe.rating || 4.5}
        </p>
        <Link href={`/recipes/${recipe.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
}