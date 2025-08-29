import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import AppCl from './assets/calculatrice/Appcal.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppCl />
  </StrictMode>,
)
