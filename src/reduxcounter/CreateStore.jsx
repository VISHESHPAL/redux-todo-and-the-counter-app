import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./CreateSlice";

export const Store = configureStore({
  reducer: {
    counter: counterSlice
  },
});
