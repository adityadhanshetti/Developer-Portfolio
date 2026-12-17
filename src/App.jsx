import { Dock, Progress, Rail, TopBar } from './components/chrome'
import Footer from './components/Footer'
import { Contact, Craft, Faq, Hero, Notes, Story, Work } from './components/sections'
import { useActiveChapter, useReveal, useScrollProgress, useTheme } from './hooks'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const active = useActiveChapter()
  useReveal()
  useScrollProgress()

  return (
    <>
      <Progress />
      <TopBar />
      <Rail active={active} />
      <main>
        <Hero />
        <Story />
        <Work />
        <Craft />
        <Notes />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Dock active={active} theme={theme} onToggle={toggleTheme} />
    </>
  )
}
