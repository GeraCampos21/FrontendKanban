import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { KanbamApp } from './KanbamApp'
import { BrowserRouter } from 'react-router'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <KanbamApp />
    </BrowserRouter>
  </StrictMode>,
)
