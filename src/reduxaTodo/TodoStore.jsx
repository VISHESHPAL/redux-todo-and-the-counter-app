import { configureStore } from "@reduxjs/toolkit";
import todoReducer from './TodoSlice'


export const todoStore = configureStore({
    reducer :{
        todos : todoReducer
    }
})