import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // This react-router-dom is a package used to handle routing in react applications.Means redirecting to different pages, By using /.
import './css/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App /> {/* This main app is to wrraped inside the <BrowserRouter></BrowserRouter> */}
    </BrowserRouter>
    
  </StrictMode>,
)
