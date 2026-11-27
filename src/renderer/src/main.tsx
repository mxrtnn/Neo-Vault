import './styles/main.scss'
import './styles/typography.scss'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import LandingPage from './pages/LandingPage'

const showLanding = new URLSearchParams(window.location.search).has('landing')

createRoot(document.getElementById('root')!).render(
  <StrictMode>{showLanding ? <LandingPage /> : <App />}</StrictMode>
)
