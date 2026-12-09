import React from 'react';
import { Translation } from 'react-i18next';

import { fetchAllNotes } from 'services/notes/notesSlice';
import { useAppDispatch, useAppSelector } from 'store';

const styles = require('./fetchNote.scss');

export const FetchNote: React.FC = () => {
  const dispatch = useAppDispatch();
  const { notes, error } = useAppSelector((state) => state.notesState);

  const handleFetchAllNotes = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    dispatch(fetchAllNotes());
  };

  return (
    <Translation ns='reactPage'>
      {(t) => (
        <div className={`center-align z-depth-2 ${styles['fetch-note-layout']}`}>
          <span className={styles['fetch-note-title']}>{t('fetchNote.asyncCalls')}</span>
          <div className='fetchAllNotes'>
            <a
              className={`btn waves-effect ${styles['fetch-note-filter-btn']}`}
              onClick={handleFetchAllNotes}
              role='button'
            >
              {t('fetchNote.fetchAllNotes')}
            </a>
          </div>
          {notes.length > 0 && (
            <ul className={`collection ${styles['fetch-note-collection']}`}>
              {notes.map((note) => (
                <li key={note.id} className='collection-item'>
                  <div>
                    Id: {note.id} &emsp; Content: {note.content}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {error !== '' && (
            <div className={`card-panel red ${styles['fetch-note-error-panel']}`}>
              <span className='white-text'>{error}</span>
            </div>
          )}
        </div>
      )}
    </Translation>
  );
};

export default FetchNote;
