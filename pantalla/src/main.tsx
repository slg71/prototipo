import React from 'react';
import ReactDOM from 'react-dom/client';
import { Demo } from './Demo';
import './estilos.css';

const contenedor =
  document.getElementById('root') ??
  document.getElementById('app') ??
  document.body.appendChild(document.createElement('div'));

ReactDOM.createRoot(contenedor).render(
  <React.StrictMode>
    <Demo />
  </React.StrictMode>
);