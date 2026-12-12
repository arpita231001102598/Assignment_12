
import { createSlice } from "@reduxjs/toolkit";

const loadOrders = () => {
  try {
    return JSON.parse(localStorage.getItem("orderly-orders")) || [];
  } catch {
    return [];
  }
};

const ordersSlice = createSlice({
  name: "orders",

  initialState: {
    orders: loadOrders()
  },

  reducers: {
    placeOrder: (state, action) => {
      state.orders.unshift({
        id: "ORD-" + Date.now(),
        date: new Date().toLocaleDateString("en-IN"),
        items: action.payload.items,
        total: action.payload.total,
        status: "Confirmed"
      });
    },

    clearOrders: (state) => {
      state.orders = [];
    }
  }
});

export const { placeOrder, clearOrders } = ordersSlice.actions;

export default ordersSlice.reducer;
