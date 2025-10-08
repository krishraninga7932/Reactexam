import { configureStore } from "@reduxjs/toolkit";
import roomReducer from "./roomSlice";
import reserveReducer from "./reserveSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    rooms: roomReducer,
    reserve: reserveReducer,
    auth: authReducer,
  },
});
