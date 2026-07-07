import React from 'react';

const PlatoCard = ({ plato, inMenu, onAdd, onEdit, onToggle, onDelete }) => {
  return (
    <div className="plato-card">
      <img src={plato.strMealThumb} alt={plato.strMeal} className="plato-image" />
      
      <div className="plato-content">
        <h3 className="plato-title">{plato.strMeal}</h3>
        
        {inMenu && (
          <>
            <p className="plato-price">
              Precio: ${plato.precio.toLocaleString('es-CL')}
            </p>
            <span className={`badge ${plato.disponible ? 'available' : 'unavailable'}`}>
              {plato.disponible ? 'Disponible' : 'Agotado'}
            </span>
          </>
        )}
        
        <div className="card-actions">
          {!inMenu ? (
            <button className="btn btn-add" onClick={() => onAdd(plato)}>
              Agregar al Menú
            </button>
          ) : (
            <>
              <button className="btn btn-edit" onClick={() => onEdit(plato.idMeal)}>
                Editar Precio
              </button>
              <button className="btn btn-toggle" onClick={() => onToggle(plato.idMeal)}>
                {plato.disponible ? 'Marcar Agotado' : 'Marcar Disponible'}
              </button>
              <button className="btn btn-delete" onClick={() => onDelete(plato.idMeal)}>
                Eliminar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlatoCard;
