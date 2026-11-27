import React from 'react'
import { createRoot } from 'react-dom/client'
import LandingPage from '../src/renderer/src/pages/LandingPage'
import '../src/renderer/src/styles/base/_reset.scss'
import '../src/renderer/src/styles/typography.scss'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LandingPage />
  </React.StrictMode>
)
