import { createSlice } from "@reduxjs/toolkit";

const todoReducer = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, completed: false });
    },
    toggleTodo: (state, action) => {

        const todo = state.find((t) => t.id === action.payload)
        if(todo ){
            todo.completed = !todo.completed
        }
    },
    deleteTodo: (state, action) => {
        return state.filter((t) => t.id !== action.payload)
    },
  },
});

export const { addTodo, deleteTodo, toggleTodo } = todoReducer.actions;
export default todoReducer.reducer;
