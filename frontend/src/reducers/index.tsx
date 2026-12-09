import { combineReducers } from '@reduxjs/toolkit';

import notesReducer from 'services/notes/notesSlice';
import todosReducer from 'services/todos/todosSlice';

const rootReducer = combineReducers({
  notesState: notesReducer,
  todosState: todosReducer,
});

export default rootReducer;
