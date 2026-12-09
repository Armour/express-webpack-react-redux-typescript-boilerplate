import axios from 'axios';

const notesUrl = '/api/v1/notes';

export interface INote {
  id: number;
  content: string;
}

interface INotesResponse<T> {
  data: T;
  error: { message: string } | null;
}

function extractError(err: unknown): Error {
  if (axios.isAxiosError(err) && err.response?.data?.error?.message) {
    return new Error(err.response.data.error.message);
  }
  return err instanceof Error ? err : new Error(String(err));
}

export default class NotesAPI {
  public static async fetchAll(): Promise<INotesResponse<{ notes: INote[] }>> {
    try {
      const res = await axios.get<INotesResponse<{ notes: INote[] }>>(notesUrl, {
        headers: { Accept: 'application/json' },
      });
      return res.data;
    } catch (err) {
      throw extractError(err);
    }
  }

  public static async fetch(id: number): Promise<INotesResponse<{ note: INote }>> {
    try {
      const res = await axios.get<INotesResponse<{ note: INote }>>(`${notesUrl}/${id}`, {
        headers: { Accept: 'application/json' },
      });
      return res.data;
    } catch (err) {
      throw extractError(err);
    }
  }

  public static async add(content: string): Promise<INotesResponse<{ note: INote }>> {
    try {
      const res = await axios.post<INotesResponse<{ note: INote }>>(
        notesUrl,
        { content },
        { headers: { 'Content-Type': 'application/json', Accept: 'application/json' } },
      );
      return res.data;
    } catch (err) {
      throw extractError(err);
    }
  }

  public static async edit(id: number, content: string): Promise<INotesResponse<{ note: INote }>> {
    try {
      const res = await axios.put<INotesResponse<{ note: INote }>>(
        `${notesUrl}/${id}`,
        { content },
        { headers: { 'Content-Type': 'application/json', Accept: 'application/json' } },
      );
      return res.data;
    } catch (err) {
      throw extractError(err);
    }
  }

  public static async remove(id: number): Promise<INotesResponse<{ note: INote }>> {
    try {
      const res = await axios.delete<INotesResponse<{ note: INote }>>(`${notesUrl}/${id}`, {
        headers: { Accept: 'application/json' },
      });
      return res.data;
    } catch (err) {
      throw extractError(err);
    }
  }
}
