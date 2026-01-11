import { createSlice } from "@reduxjs/toolkit";

// 🔹 LocalStorage se initial data lo
const savedUser = JSON.parse(localStorage.getItem("currentUser"));

const initialState = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  currentUser: savedUser || null,
  isAuthenticated: !!savedUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // ✅ REGISTER
    register: (state, action) => {
      state.users.push(action.payload);
      localStorage.setItem("users", JSON.stringify(state.users));
    },

    // ✅ LOGIN
    login: (state, action) => {
      const user = state.users.find(
        (u) =>
          u.email === action.payload.email &&
          u.password === action.payload.password
      );

      if (user) {
        state.currentUser = user;
        state.isAuthenticated = true;
        localStorage.setItem("currentUser", JSON.stringify(user));
      } else {
        alert("Invalid email or password");
      }
    },

    // ✅ LOGOUT
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      localStorage.removeItem("currentUser");
    },
  },
});

export const { register, login, logout } = authSlice.actions;
export default authSlice.reducer;
