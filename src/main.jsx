import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App'; // <- App ko import karo
import './index.css'; // agar koi CSS file hai to
import './App.css';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />  {/* yaha App component load hoga */}
  </React.StrictMode>,
);
