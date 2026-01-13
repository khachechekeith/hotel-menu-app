import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import MainApp from './MainApp';  // ← Make sure this line is correct

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MainApp />  // ← Make sure this is MainApp, NOT App
  </React.StrictMode>
);