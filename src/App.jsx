import React from 'react';
import { HashRouter } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <AppRoutes />
      </StoreProvider>
    </HashRouter>
  );
}
