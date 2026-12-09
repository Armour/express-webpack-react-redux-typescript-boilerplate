import React from 'react';

import { setVisibilityFilter } from 'services/todos/todosSlice';
import { useAppDispatch, useAppSelector } from 'store';

const styles = require('./todoFilter.scss');

interface ITodoFilterProps {
  filter: string;
  children?: React.ReactNode;
}

export const TodoFilter: React.FC<ITodoFilterProps> = ({ filter, children }) => {
  const dispatch = useAppDispatch();
  const active = useAppSelector((state) => state.todosState.visibilityFilter === filter);

  const onClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    dispatch(setVisibilityFilter(filter));
  };

  const btnClass = active
    ? `btn waves-effect waves-light ${styles['todo-filter-btn']}`
    : `btn-flat waves-effect waves-light ${styles['todo-filter-btn']}`;

  return (
    <a href='#' className={btnClass} onClick={onClick}>
      {children}
    </a>
  );
};

export default TodoFilter;
