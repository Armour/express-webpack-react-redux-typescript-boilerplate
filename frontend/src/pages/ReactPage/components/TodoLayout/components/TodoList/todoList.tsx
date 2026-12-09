import React from 'react';

import { VISIBILITY_FILTER_OPTIONS } from 'services/todos/constants';
import { ITodo, toggleTodo } from 'services/todos/todosSlice';
import { useAppDispatch, useAppSelector } from 'store';
import Todo from './components/Todo';

const getVisibleTodos = (todos: ITodo[], visibilityFilter: string): ITodo[] => {
  switch (visibilityFilter) {
    case VISIBILITY_FILTER_OPTIONS.SHOW_COMPLETED:
      return todos.filter((t) => t.completed);
    case VISIBILITY_FILTER_OPTIONS.SHOW_ACTIVE:
      return todos.filter((t) => !t.completed);
    case VISIBILITY_FILTER_OPTIONS.SHOW_ALL:
    default:
      return todos;
  }
};

export const TodoList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { todos, visibilityFilter } = useAppSelector((state) => state.todosState);
  const visibleTodos = getVisibleTodos(todos, visibilityFilter);

  const handleClick = (id: string) => (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    dispatch(toggleTodo(id));
  };

  if (visibleTodos.length === 0) {
    return null;
  }

  return (
    <ul className='collection'>
      {visibleTodos.map((todo) => (
        <Todo key={todo.id} {...todo} onClick={handleClick(todo.id)} />
      ))}
    </ul>
  );
};

export default TodoList;
