import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './AuthContext.jsx'
import enricoImage from './assets/enrico-bet-lc7xcWebECc-unsplash.jpg'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)

// Set body background image for dark theme
document.body.style.backgroundImage = `url(${enricoImage})`
document.body.style.backgroundSize = 'cover'
document.body.style.backgroundPosition = 'center'
document.body.style.backgroundAttachment = 'fixed'
document.body.style.margin = '0'
document.body.style.fontFamily = 'Georgia, serif'
