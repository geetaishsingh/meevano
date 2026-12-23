import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/main.scss'
import Trust from './components/Trust/Trust'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Trust/>
  </StrictMode>,
)
