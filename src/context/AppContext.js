import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  products: [],
  loading: false,
  error: null
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  const fetchProducts = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      console.log('Fetching from:', `${API_BASE}/products`);
      
      const response = await fetch(`${API_BASE}/products`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const products = await response.json();
      console.log('Fetched products:', products);
      
      // Transform data to ensure consistent structure
      const transformedProducts = products.map(product => ({
        id: product._id || product.id,
        name: product.name,
        brand: product.brand,
        originalPrice: product.originalPrice,
        salePrice: product.salePrice,
        rating: product.rating || 0,
        reviews: product.reviews || [],
        image: product.image || '/placeholder.jpg'
      }));
      
      dispatch({ type: 'SET_PRODUCTS', payload: transformedProducts });
    } catch (error) {
      console.error('Error fetching products:', error);
      dispatch({ type: 'SET_ERROR', payload: error.message });
      
      // Fallback to dummy data if API fails
      const fallbackProducts = [
        {
          id: 1,
          name: "Sample Product",
          brand: "Sample Brand",
          originalPrice: 100,
          salePrice: 80,
          image: "/placeholder.jpg"
        }
      ];
      dispatch({ type: 'SET_PRODUCTS', payload: fallbackProducts });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    ...state,
    fetchProducts
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

