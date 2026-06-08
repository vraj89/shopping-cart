import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const initialState = {
  cartItems: [],
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cartItems.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        const newQuantity = Math.min(existingItem.quantity + 1, 10);
        return {
          ...state,
          cartItems: state.cartItems.map(item =>
            item.id === action.payload.id ? { ...item, quantity: newQuantity } : item
          ),
        };
      }
      
      return {
        ...state,
        cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }],
      };
    }
    
    case 'UPDATE_QUANTITY': {
      const { id, amount } = action.payload;
      return {
        ...state,
        cartItems: state.cartItems.map(item => {
          if (item.id === id) {
            const newQuantity = Math.max(1, Math.min(item.quantity + amount, 10));
            return { ...item, quantity: newQuantity };
          }
          return item;
        }),
      };
    }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter(item => item.id !== action.payload),
      };
      
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const updateQuantity = (id, amount) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, amount } });
  };

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const totalItems = state.cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems: state.cartItems, 
      addToCart, 
      updateQuantity, 
      removeFromCart,
      totalItems 
    }}>
      {children}
    </CartContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
