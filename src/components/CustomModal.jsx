import React, { useState, useEffect } from 'react';

const CustomModal = ({ isOpen, type, message, onConfirm, onCancel }) => {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (isOpen) {
      setInputValue('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === 'prompt') {
      onConfirm(inputValue);
    } else {
      onConfirm();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <p className="modal-message">{message}</p>
        
        <form onSubmit={handleSubmit}>
          {type === 'prompt' && (
            <input 
              type="number" 
              className="modal-input" 
              value={inputValue} 
              onChange={(e) => setInputValue(e.target.value)} 
              autoFocus
              placeholder="Ej: 5000"
            />
          )}
          
          <div className="modal-actions">
            {(type === 'prompt' || type === 'confirm') && (
              <button type="button" className="btn btn-edit" onClick={onCancel}>
                Cancelar
              </button>
            )}
            <button type="submit" className="btn btn-add">
              Aceptar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomModal;
