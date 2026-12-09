import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

import { VISIBILITY_FILTER_OPTIONS } from './constants';

export interface ITodo {
  id: string;
  text: string;
  completed: boolean;
}

export interface ITodosState {
  todos: ITodo[];
  visibilityFilter: string;
}

const initialState: ITodosState = {
  todos: [],
  visibilityFilter: VISIBILITY_FILTER_OPTIONS.SHOW_ALL,
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<ITodo>) {
        state.todos.push(action.payload);
      },
      prepare(text: string) {
        return {
          payload: {
            id: uuidv4(),
            text,
            completed: false,
          },
        };
      },
    },
    toggleTodo(state, action: PayloadAction<string>) {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    setVisibilityFilter(state, action: PayloadAction<string>) {
      state.visibilityFilter = action.payload;
    },
  },
});

export const { addTodo, toggleTodo, setVisibilityFilter } = todosSlice.actions;
export default todosSlice.reducer;
