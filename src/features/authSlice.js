
import { createSlice } from "@reduxjs/toolkit";

const loadAuth = () => {
  try {
    return JSON.parse(localStorage.getItem("orderly-auth")) || {
      user: null,
      isAuthenticated: false
    };
  } catch {
    return {
      user: null,
      isAuthenticated: false
    };
  }
};

const authSlice = createSlice({
  name: "auth",

  initialState: loadAuth(),

  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    }
  }
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
