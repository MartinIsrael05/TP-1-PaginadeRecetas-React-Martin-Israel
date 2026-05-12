import RecipeDetailContainer from '@/containers/RecipeDetailContainer';

export default async function RecipePage({ params }) {
  const { id } = await params;
  return <RecipeDetailContainer id={id} />;
}