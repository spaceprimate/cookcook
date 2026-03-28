import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { PencilSquare, CheckSquare } from 'react-bootstrap-icons';
import { useAppDispatch } from '../store/hooks';
import { updateTitle, removeRecipe } from '../store/recipesSlice';

interface RecipeTitleProps {
  recipeId: string;
  initialValue: string;
}

const RecipeTitle: React.FC<RecipeTitleProps> = ({ recipeId, initialValue }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const dispatch = useAppDispatch();

  const handleSave = () => {
    dispatch(updateTitle({ id: recipeId, title: value }));
    setIsEditing(false);
  };

  const handleRemove = () => {
    dispatch(removeRecipe(recipeId));
  };

  return (
    <div
      className="d-flex justify-content-between align-items-center p-3 mb-3"
      style={{ backgroundColor: '#000', color: '#fff' }}
    >
      {isEditing ? (
        <Form.Control
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter recipe title..."
          autoFocus
          style={{ flex: 1, marginRight: '10px' }}
        />
      ) : (
        <h4 className="mb-0" style={{ flex: 1 }}>
          {value || <span style={{ opacity: 0.6 }}>Untitled Recipe</span>}
        </h4>
      )}
      {!isEditing ? (
        <PencilSquare
          size={20}
          style={{ cursor: 'pointer' }}
          onClick={() => setIsEditing(true)}
        />
      ) : (
        <div className="d-flex align-items-center" style={{ gap: '8px' }}>
          <Button variant="danger" size="sm" onClick={handleRemove}>
            Remove
          </Button>
          <CheckSquare
            size={20}
            style={{ cursor: 'pointer', color: '#4caf50' }}
            onClick={handleSave}
          />
        </div>
      )}
    </div>
  );
};

export default RecipeTitle;
