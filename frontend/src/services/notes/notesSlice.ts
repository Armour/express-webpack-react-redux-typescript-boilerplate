import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import NotesAPI, { INote } from './apis';

export type { INote };

export interface INotesState {
  notes: INote[];
  loading: boolean;
  error: string;
}

const initialState: INotesState = {
  notes: [],
  loading: false,
  error: '',
};

export const fetchAllNotes = createAsyncThunk('notes/fetchAll', async () => {
  const res = await NotesAPI.fetchAll();
  return res.data.notes;
});

export const fetchNote = createAsyncThunk('notes/fetchOne', async (id: number) => {
  const res = await NotesAPI.fetch(id);
  return res.data.note;
});

export const addNote = createAsyncThunk('notes/add', async (content: string) => {
  const res = await NotesAPI.add(content);
  return res.data.note;
});

export const editNote = createAsyncThunk(
  'notes/edit',
  async ({ id, content }: { id: number; content: string }) => {
    const res = await NotesAPI.edit(id, content);
    return res.data.note;
  },
);

export const removeNote = createAsyncThunk('notes/remove', async (id: number) => {
  const res = await NotesAPI.remove(id);
  return res.data.note;
});

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllNotes.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(fetchAllNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.notes = action.payload;
        state.error = '';
      })
      .addCase(fetchAllNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch notes';
      })
      .addCase(addNote.fulfilled, (state, action) => {
        state.loading = false;
        state.notes.push(action.payload);
        state.error = '';
      })
      .addCase(addNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to add note';
      })
      .addCase(editNote.fulfilled, (state, action) => {
        state.loading = false;
        const idx = state.notes.findIndex((n) => n.id === action.payload.id);
        if (idx !== -1) {
          state.notes[idx] = action.payload;
        }
        state.error = '';
      })
      .addCase(removeNote.fulfilled, (state, action) => {
        state.loading = false;
        state.notes = state.notes.filter((n) => n.id !== action.payload.id);
        state.error = '';
      });
  },
});

export default notesSlice.reducer;
