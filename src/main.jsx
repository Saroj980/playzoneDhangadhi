import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Always ensure Light Mode by default matching Khan Academy Kids pure white aesthetic
if (localStorage.getItem('playzone-theme') === 'dark') {
  localStorage.setItem('playzone-theme', 'light')
}
document.documentElement.classList.remove('dark')
document.documentElement.setAttribute('data-theme', 'light')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
