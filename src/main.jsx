import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Toast from './ToastProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toast>
      <App />
    </Toast>
  </StrictMode>,
)
