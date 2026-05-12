'use client';

import { useState, useEffect } from 'react';
import RecipeDetail from '@/components/RecipeDetail';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getRecipeById } from '@/lib/recipeApi';

export default function RecipeDetailContainer({ id }) {
  const [recipe, setRecipe] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const data = await getRecipeById(id);
        setRecipe(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  return (
    <div>
      <Navbar />
      <main>
        {loading && <p>Cargando receta...</p>}
        {error && <p>Error: {error}</p>}
        {!loading && !error && <RecipeDetail recipe={recipe} />}
      </main>
      <Footer />
    </div>
  );
}