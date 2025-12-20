import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { PencilSquare, CheckSquare } from 'react-bootstrap-icons';
import { useAppDispatch } from '../store/hooks';
import { updateInstructions } from '../store/recipesSlice';

interface InstructionsColumnProps {
  recipeId: string;
  initialValue: string;
}

const InstructionsColumn: React.FC<InstructionsColumnProps> = ({ recipeId, initialValue }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);
  const dispatch = useAppDispatch();

  const handleSave = () => {
    dispatch(updateInstructions({ id: recipeId, instructions: value }));
    setIsEditing(false);
  };

  return (
    <div className="d-flex flex-column h-100">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <strong>Instructions</strong>
        {!isEditing ? (
          <PencilSquare
            size={20}
            style={{ cursor: 'pointer' }}
            onClick={() => setIsEditing(true)}
          />
        ) : (
          <CheckSquare
            size={20}
            style={{ cursor: 'pointer', color: 'green' }}
            onClick={handleSave}
          />
        )}
      </div>
      {isEditing ? (
        <Form.Control
          as="textarea"
          rows={5}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter instructions..."
        />
      ) : (
        <div className="border rounded p-2 flex-grow-1" style={{ minHeight: '100px', whiteSpace: 'pre-wrap' }}>
          {value || <span className="text-muted">Click edit to add instructions</span>}
        </div>
      )}
    </div>
  );
};

export default InstructionsColumn;
