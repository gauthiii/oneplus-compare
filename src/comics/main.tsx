import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './comics.css'
import { ComicsPage } from './ComicsPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ComicsPage />
  </StrictMode>,
)
