import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

const root = document.querySelector<HTMLDivElement>('#root');

if (!root) throw new Error('Falta el <div id =`root`> en index.html');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
