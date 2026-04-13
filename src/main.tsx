import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="p-8 font-sans">
      <h1 className="text-2xl font-bold text-gray-900">Sol DS Storybook</h1>
      <p className="mt-2 text-gray-600">Design system component library.</p>
    </div>
  </StrictMode>,
)
