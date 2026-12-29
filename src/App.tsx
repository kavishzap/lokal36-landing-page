import { Bill } from './components/Bill'
import { Demo } from './components/Demo'
import { Devices } from './components/Devices'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { Local } from './components/Local'
import { Nav } from './components/Nav'
import { Pricing } from './components/Pricing'
import { Questions } from './components/Questions'

export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Journey />
        <Devices />
        <Bill />
        <Local />
        <Pricing />
        <Questions />
        <Demo />
      </main>
    </>
  )
}
