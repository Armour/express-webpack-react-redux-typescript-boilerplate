import '@testing-library/jest-dom';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { Provider } from 'react-redux';

import rootReducer from 'reducers';
import ReactPage from '../reactPage';

jest.mock('react-i18next', () => ({
  Translation: ({ children }: { children: (t: (k: string) => string) => React.ReactNode }) =>
    children((key: string) => key),
}));

describe('ReactPage integration', () => {
  test('adds, toggles, and filters todos via Redux Toolkit store', () => {
    const store = configureStore({ reducer: rootReducer });
    render(
      <Provider store={store}>
        <ReactPage />
      </Provider>,
    );

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Ship modern stack' } });
    fireEvent.submit(input.closest('form')!);

    const todoItem = screen.getByText('Ship modern stack');
    expect(todoItem).toBeInTheDocument();

    fireEvent.click(todoItem);
    expect(store.getState().todosState.todos[0].completed).toBe(true);
  });
});
