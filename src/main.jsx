import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/space-grotesk/wght.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/journey.css'
import './styles/library.css'
import './styles/research.css'
import './styles/lectures.css'
import './styles/expertise.css'
import './styles/achievements.css'
import './styles/contact.css'
import './styles/pages.css'
import App from './App.jsx'
import { PREVIEW } from './lib/env.js'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')
createRoot(document.getElementById('root')).render(
  PREVIEW ? <MemoryRouter><App /></MemoryRouter> : <BrowserRouter basename={base}><App /></BrowserRouter>,
)
