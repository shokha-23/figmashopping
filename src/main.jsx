
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import Routescomp from './routes'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  
    <Routescomp/>
  </BrowserRouter>
)
