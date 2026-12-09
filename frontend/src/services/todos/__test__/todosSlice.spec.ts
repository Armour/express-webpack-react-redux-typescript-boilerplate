import { VISIBILITY_FILTER_OPTIONS } from '../constants';
import todosReducer, { addTodo, setVisibilityFilter, toggleTodo } from '../todosSlice';

describe('todosSlice', () => {
  test('adds a todo item', () => {
    const state = todosReducer(undefined, addTodo('Learn RTK'));
    expect(state.todos).toHaveLength(1);
    expect(state.todos[0].text).toBe('Learn RTK');
    expect(state.todos[0].completed).toBe(false);
    expect(state.todos[0].id).toBeTruthy();
  });

  test('toggles a todo item', () => {
    const added = todosReducer(undefined, addTodo('Toggle me'));
    const id = added.todos[0].id;
    const toggled = todosReducer(added, toggleTodo(id));
    expect(toggled.todos[0].completed).toBe(true);
  });

  test('updates visibility filter', () => {
    const state = todosReducer(
      undefined,
      setVisibilityFilter(VISIBILITY_FILTER_OPTIONS.SHOW_COMPLETED),
    );
    expect(state.visibilityFilter).toBe(VISIBILITY_FILTER_OPTIONS.SHOW_COMPLETED);
  });
});
