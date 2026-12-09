import notesReducer, { addNote, editNote, fetchAllNotes, removeNote } from '../notesSlice';

describe('notesSlice', () => {
  test('handles fetchAllNotes fulfilled and rejected', () => {
    const fulfilled = notesReducer(
      undefined,
      fetchAllNotes.fulfilled([{ id: 1, content: 'hello' }], 'req-1'),
    );
    expect(fulfilled.loading).toBe(false);
    expect(fulfilled.notes).toEqual([{ id: 1, content: 'hello' }]);
    expect(fulfilled.error).toBe('');

    const rejected = notesReducer(
      fulfilled,
      fetchAllNotes.rejected(new Error('Network down'), 'req-2'),
    );
    expect(rejected.loading).toBe(false);
    expect(rejected.error).toBe('Network down');
  });

  test('handles addNote, editNote, and removeNote', () => {
    let state = notesReducer(
      undefined,
      addNote.fulfilled({ id: 1, content: 'first' }, 'req-1', 'first'),
    );
    expect(state.notes).toEqual([{ id: 1, content: 'first' }]);

    state = notesReducer(
      state,
      editNote.fulfilled({ id: 1, content: 'edited' }, 'req-2', { id: 1, content: 'edited' }),
    );
    expect(state.notes).toEqual([{ id: 1, content: 'edited' }]);

    state = notesReducer(
      state,
      removeNote.fulfilled({ id: 1, content: 'edited' }, 'req-3', 1),
    );
    expect(state.notes).toEqual([]);
  });
});
