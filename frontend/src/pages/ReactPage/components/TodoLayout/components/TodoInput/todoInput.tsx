import React, { Fragment, useRef } from 'react';
import { Translation } from 'react-i18next';

import { addTodo } from 'services/todos/todosSlice';
import { useAppDispatch } from 'store';

export const TodoInput: React.FC = () => {
  const dispatch = useAppDispatch();
  const inputRef = useRef<HTMLInputElement>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const value = inputRef.current?.value.trim();
    if (!value) {
      return;
    }
    dispatch(addTodo(value));
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <Translation ns='reactPage'>
      {(t) => (
        <Fragment>
          <form onSubmit={onSubmit}>
            <div className='input-field'>
              <input id='input-addTodo' type='text' ref={inputRef} />
              <label htmlFor='input-addTodo'>{t('todoLayout.todoInput.addTodo')}</label>
            </div>
          </form>
        </Fragment>
      )}
    </Translation>
  );
};

export default TodoInput;
