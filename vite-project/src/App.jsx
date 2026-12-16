import { useHouseTheme } from './theme/useHouseTheme'
import { HOUSES } from './theme/houses'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SortingHat from './components/SortingHat'
import Houses from './components/Houses'
import Spells from './components/Spells'
import Wizards from './components/Wizards'
import Years from './components/Years'
import DiagonAlley from './components/DiagonAlley'
import Footer from './components/Footer'
import CursorTrail from './components/CursorTrail'

function App() {
  const { house } = useHouseTheme()

  return (
    <>
      <a className="skip-link" href="#sorting">Skip the intro</a>
      <Navbar />
      <main>
        <Hero />
        <SortingHat />
        <Houses />
        <Spells />
        <Wizards />
        <Years />
        <DiagonAlley />
      </main>
      <Footer />
      <CursorTrail activeKind={house ? HOUSES[house].particle : 'stars'} />
    </>
  )
}

export default App
