import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

const prefersDark = localStorage.getItem('theme') === 'dark' || window.matchMedia("(prefers-color-scheme: dark)").matches

if (prefersDark) {
  document.documentElement.classList.add("dark")
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
