import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'

// Links shared before the move to clean URLs look like "/#/case-study/dev-hub".
// Send them to "/case-study/dev-hub" before the router reads the address.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1))
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
