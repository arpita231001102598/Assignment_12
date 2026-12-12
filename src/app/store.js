
import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/productsSlice";
import cartReducer from "../features/cartSlice";
import authReducer from "../features/authSlice";
import ordersReducer from "../features/ordersSlice";

const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Redux Action:", action.type);

  return next(action);
};

const persistenceMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  const state = store.getState();

  try {
    localStorage.setItem(
      "orderly-cart",
      JSON.stringify(state.cart.items)
    );

    localStorage.setItem(
      "orderly-auth",
      JSON.stringify(state.auth)
    );

    localStorage.setItem(
      "orderly-orders",
      JSON.stringify(state.orders.orders)
    );
  } catch (error) {
    console.error("Persistence error:", error);
  }

  return result;
};

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loggerMiddleware,
      persistenceMiddleware
    )
});

export default store;
