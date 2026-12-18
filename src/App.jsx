import { Dock, Progress, TopBar } from './components/chrome'
import Footer from './components/Footer'
import { Contact, Craft, Experience, Faq, Hero, Story, Work } from './components/sections'
import { useActiveChapter, useReveal, useScrollProgress } from './hooks'

export default function App() {
  const active = useActiveChapter()
  useReveal()
  useScrollProgress()

  return (
    <>
      <Progress />
      <TopBar />
      <main>
        <Hero />
        <Story />
        <Experience />
        <Work />
        <Craft />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Dock active={active} />
    </>
  )
}
