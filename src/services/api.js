const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?a=Chile';

export const fetchChileanDishes = async () => {
  const response = await fetch(API_URL);
  
  if (!response.ok) {
    throw new Error('Error al conectar con la API de TheMealDB');
  }
  
  const data = await response.json();
  
  return data.meals || [];
};
