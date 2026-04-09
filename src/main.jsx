import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Roboto Font requested explicitly by Material Design specifications (Google's requirement)
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
