import '@fontsource-variable/red-hat-display'
import '@fontsource-variable/red-hat-display/wght-italic.css'
import '@fontsource-variable/red-hat-text'
import '@fontsource-variable/red-hat-mono'
import { MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { LangProvider } from './lang'
import { OrderProvider } from './order'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <OrderProvider>
          <App />
        </OrderProvider>
      </LangProvider>
    </MotionConfig>
  </StrictMode>,
)
