import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MenuPizarra from './components/MenuPizarra';
import PlatoCard from './components/PlatoCard';
import CustomModal from './components/CustomModal';
import { fetchChileanDishes } from './services/api';
import './App.css';

function App() {
  const [menu, setMenu] = useState(() => {
    try {
      const saved = localStorage.getItem('cocina_chilena_menu');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  });

  const [catalogo, setCatalogo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: 'alert',
    message: '',
    onConfirm: () => {},
    onCancel: () => {}
  });

  const closeModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const showAlert = (message) => {
    setModalConfig({
      isOpen: true,
      type: 'alert',
      message,
      onConfirm: closeModal,
      onCancel: closeModal
    });
  };

  const showPrompt = (message, onConfirmCallback) => {
    setModalConfig({
      isOpen: true,
      type: 'prompt',
      message,
      onConfirm: (val) => {
        closeModal();
        onConfirmCallback(val);
      },
      onCancel: closeModal
    });
  };

  const showConfirm = (message, onConfirmCallback) => {
    setModalConfig({
      isOpen: true,
      type: 'confirm',
      message,
      onConfirm: () => {
        closeModal();
        onConfirmCallback();
      },
      onCancel: closeModal
    });
  };

  useEffect(() => {
    localStorage.setItem('cocina_chilena_menu', JSON.stringify(menu));
  }, [menu]);

  const loadCatalogo = async () => {
    setLoading(true);
    setError(null);
    try {
      const dishes = await fetchChileanDishes();
      
      const hidratedDishes = dishes.map(dish => ({
        ...dish,
        precio: 0,
        disponible: true
      }));
      
      setCatalogo(hidratedDishes);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCatalogo();
  }, []);

  const handleAdd = (platoApi) => {
    if (menu.some(item => item.idMeal === platoApi.idMeal)) {
      showAlert('El plato ya se encuentra en el menú.');
      return;
    }

    showPrompt(`Ingrese el precio para: ${platoApi.strMeal}`, (input) => {
      if (input === null || input === undefined) return;
      
      const precioParsed = Number(input);
      if (Number.isNaN(precioParsed) || precioParsed < 0 || input.trim() === '') {
        showAlert('Precio inválido. Debe ingresar un número mayor o igual a 0.');
        return;
      }
      
      const nuevoPlato = {
        ...platoApi,
        precio: precioParsed
      };

      setMenu(prevMenu => [...prevMenu, nuevoPlato]);
    });
  };

  const handleEdit = (idMeal) => {
    const plato = menu.find(p => p.idMeal === idMeal);
    if (!plato) return;

    showPrompt(`Ingrese nuevo precio para: ${plato.strMeal}`, (input) => {
      if (input === null || input === undefined) return;
      
      const nuevoPrecio = Number(input);
      if (Number.isNaN(nuevoPrecio) || nuevoPrecio < 0 || input.trim() === '') {
        showAlert('Precio inválido. Debe ingresar un número mayor o igual a 0.');
        return;
      }

      setMenu(prevMenu => 
        prevMenu.map(item => 
          item.idMeal === idMeal ? { ...item, precio: nuevoPrecio } : item
        )
      );
    });
  };

  const handleToggle = (idMeal) => {
    setMenu(prevMenu => 
      prevMenu.map(item => 
        item.idMeal === idMeal ? { ...item, disponible: !item.disponible } : item
      )
    );
  };

  const handleDelete = (idMeal) => {
    showConfirm("¿Está seguro de eliminar este plato del menú?", () => {
      setMenu(prevMenu => prevMenu.filter(item => item.idMeal !== idMeal));
    });
  };

  return (
    <div className="app-container">
      <Navbar />

      <main>
        <section>
          <h2 className="section-title">Mi Menú Activo</h2>
          {menu.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No hay platos en el menú. Agrega desde el catálogo.</p>
          ) : (
            <MenuPizarra>
              {menu.map(plato => (
                <PlatoCard 
                  key={plato.idMeal} 
                  plato={plato} 
                  inMenu={true}
                  onEdit={handleEdit}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
            </MenuPizarra>
          )}
        </section>

        <section style={{ marginTop: '4rem' }}>
          <h2 className="section-title">Catálogo TheMealDB (Chile)</h2>
          
          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Cargando platos desde la API...</p>
            </div>
          )}

          {error && (
            <div className="error-container">
              <p style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>{error}</p>
              <button className="btn-retry" onClick={loadCatalogo}>Reintentar</button>
            </div>
          )}

          {!loading && !error && (
            <MenuPizarra>
              {catalogo.map(plato => (
                <PlatoCard 
                  key={plato.idMeal} 
                  plato={plato} 
                  inMenu={false}
                  onAdd={handleAdd}
                />
              ))}
            </MenuPizarra>
          )}
        </section>
      </main>

      <CustomModal 
        isOpen={modalConfig.isOpen}
        type={modalConfig.type}
        message={modalConfig.message}
        onConfirm={modalConfig.onConfirm}
        onCancel={modalConfig.onCancel}
      />
    </div>
  );
}

export default App;
