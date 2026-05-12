'use client';

import { useState, useEffect } from 'react';
import RecipesGrid from '@/components/RecipesGrid';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getRecipes } from '@/lib/recipeApi';

export default function RecipesContainer() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const data = await getRecipes();
        setRecipes(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);
  
  return (
    <div>
      <Navbar />
      <main>
        <section className="hero">
          <div className="container">
            <h1>Las mejores recetas para un dia de antojo</h1>
            <p>Descubri recetas <strong>simples, ricas y caseras</strong>, para cualquier momento del dia.</p>
          </div>
        </section>

        {loading && <p>Cargando recetas...</p>}
        {error && <p>Error: {error}</p>}
        {!loading && !error && <RecipesGrid recipes={recipes} title="Ultimas recetas" />}
      </main>
      <Footer />
    </div>
  );
}