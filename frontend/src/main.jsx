import { StrictMode } from 'react'; // React strict mode
import { createRoot } from 'react-dom/client'; // React root
import './index.css'; // Global CSS
import App from './App.jsx'; // Main application

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);