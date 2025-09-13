import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './theme.css'

const rootEl = document.getElementById('root')!
createRoot(rootEl).render(<App />)
;(window as any).__APP_MOUNTED__ = true
