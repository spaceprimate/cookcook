import { Container, Button } from 'react-bootstrap';
import { useAppSelector, useAppDispatch } from './store/hooks';
import { addRecipe } from './store/recipesSlice';
import RecipeRow from './components/RecipeRow';
import './App.css';

function App() {
  const recipes = useAppSelector((state) => state.recipes.recipes);
  const dispatch = useAppDispatch();

  return (
    <Container className="py-4">
      <h1 className="mb-4 text-center">COOKCOOK</h1>
      <div className="mb-3">
        <Button variant="success" onClick={() => dispatch(addRecipe())}>
          Add Recipe
        </Button>
      </div>
      {recipes.map((recipe) => (
        <RecipeRow key={recipe.id} recipe={recipe} />
      ))}
    </Container>
  );
}

export default App;
