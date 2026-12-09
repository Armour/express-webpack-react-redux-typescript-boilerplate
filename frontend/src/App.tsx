import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

import router from 'router';
import { store as appStore } from 'store';

interface IAppProps {
  store?: typeof appStore;
}

const App: React.FC<IAppProps> = ({ store = appStore }) => (
  <Provider store={store}>
    <BrowserRouter>{router}</BrowserRouter>
  </Provider>
);

export default App;
