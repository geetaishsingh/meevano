import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '@fontsource/gelasio/latin-400.css'
import '@fontsource/gelasio/latin-ext-400.css'
import '@fontsource/red-hat-text/latin-400.css'
import '@fontsource/red-hat-text/latin-500.css'
import '@fontsource/red-hat-text/latin-700.css'
import './styles/main.scss'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
