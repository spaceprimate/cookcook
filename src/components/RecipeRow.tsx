import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import RecipeTitle from './RecipeTitle';
import IngredientsColumn from './IngredientsColumn';
import InstructionsColumn from './InstructionsColumn';
import TimerColumn from './TimerColumn';
import type { Recipe } from '../store/recipesSlice';

interface RecipeRowProps {
  recipe: Recipe;
}

const RecipeRow: React.FC<RecipeRowProps> = ({ recipe }) => {
  return (
    <Card className="mb-3">
      <RecipeTitle recipeId={recipe.id} initialValue={recipe.title} />
      <Card.Body>
        <Row>
          <Col md={4}>
            <IngredientsColumn recipeId={recipe.id} initialValue={recipe.ingredients} />
          </Col>
          <Col md={4}>
            <InstructionsColumn recipeId={recipe.id} initialValue={recipe.instructions} />
          </Col>
          <Col md={4}>
            <TimerColumn />
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default RecipeRow;
