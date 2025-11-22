import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Button , createTheme , ThemeProvider } from 'flowbite-react'


// const customTheme = createTheme({  });

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
  
    <App />

  </ThemeProvider>
)
