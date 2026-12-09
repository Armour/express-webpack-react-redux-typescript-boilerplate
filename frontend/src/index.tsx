import React from 'react';
import { createRoot } from 'react-dom/client';

import 'i18n';

import App from 'App';
import { store } from 'store';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App store={store} />
    </React.StrictMode>,
  );
}
