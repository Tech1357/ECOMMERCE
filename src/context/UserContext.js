import React, { createContext, useContext, useReducer } from 'react';

const UserContext = createContext();

const userReducer = (state, action) => {
  switch (action.type) {
    case 'SIGN_UP':
      return {
        ...state,
        users: [...state.users, action.payload]
      };
    case 'SIGN_IN':
      return {
        ...state,
        currentUser: action.payload,
        isAuthenticated: true
      };
    case 'SIGN_OUT':
      return {
        ...state,
        currentUser: null,
        isAuthenticated: false
      };
    default:
      return state;
  }
};

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, {
    users: [],
    currentUser: null,
    isAuthenticated: false
  });

  const signUp = (userData) => {
    const user = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    dispatch({ type: 'SIGN_UP', payload: user });
    return user;
  };

  const signIn = (email, password) => {
    const user = state.users.find(u => u.email === email && u.password === password);
    if (user) {
      dispatch({ type: 'SIGN_IN', payload: user });
      return { success: true, user };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const signOut = () => {
    dispatch({ type: 'SIGN_OUT' });
  };

  return (
    <UserContext.Provider value={{
      ...state,
      signUp,
      signIn,
      signOut
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}