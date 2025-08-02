import React, { createContext, useContext, useReducer } from 'react';

const OrdersContext = createContext();

const ordersReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ORDER':
      return {
        ...state,
        orders: [...state.orders, action.payload]
      };
    default:
      return state;
  }
};

export function OrdersProvider({ children }) {
  const [state, dispatch] = useReducer(ordersReducer, { orders: [] });

  const addOrder = (orderData) => {
    const order = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      ...orderData
    };
    dispatch({ type: 'ADD_ORDER', payload: order });
  };

  return (
    <OrdersContext.Provider value={{
      orders: state.orders,
      addOrder
    }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
}